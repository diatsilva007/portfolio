import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createServer } from "vite";

if (typeof WebSocket === "undefined") {
  throw new Error("Este teste requer Node.js 22 ou posterior.");
}

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const chromePath = chromeCandidates.find(existsSync);
if (!chromePath) {
  throw new Error("Chrome/Chromium não encontrado. Defina CHROME_PATH.");
}

const temp = mkdtempSync(path.join(tmpdir(), "portfolio-whatsapp-test-"));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const pending = new Map();
let sequence = 0;
let socket;
let server;
let chrome;
let testFailure;
const pageErrors = [];
const interceptionErrors = [];

function command(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await command("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

async function until(expression, label) {
  for (let i = 0; i < 100; i++) {
    if (await evaluate(expression)) return;
    await wait(100);
  }
  throw new Error(`Tempo esgotado: ${label}`);
}

async function key(keyName, shift = false) {
  const code = { Enter: 13, Tab: 9, Escape: 27 }[keyName];
  const event = {
    key: keyName,
    code: keyName,
    windowsVirtualKeyCode: code,
    nativeVirtualKeyCode: code,
    modifiers: shift ? 8 : 0,
  };
  await command("Input.dispatchKeyEvent", {
    type: "keyDown",
    ...event,
    ...(keyName === "Enter" ? { text: "\r", unmodifiedText: "\r" } : {}),
  });
  await command("Input.dispatchKeyEvent", { type: "keyUp", ...event });
  await wait(50);
}

async function activate(selector) {
  const found = await evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) return false;
    element.focus();
    return true;
  })()`);
  assert.equal(found, true, `Elemento não encontrado: ${selector}`);
  await key("Enter");
}

async function openModal() {
  await evaluate("void (window.__testTrigger = document.querySelector('.whatsapp-float:not(.whatsapp-float--top)'))");
  await activate(".whatsapp-float:not(.whatsapp-float--top)");
  await until("Boolean(document.querySelector('.wh-modal'))", "abrir modal");
  await until(
    "document.activeElement === document.querySelector('.wh-modal-input')",
    "foco inicial",
  );
}

async function fill(values) {
  await evaluate(`(() => {
    const fields = document.querySelectorAll('.wh-modal-input');
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    ${JSON.stringify(values)}.forEach((value, i) => {
      set.call(fields[i], value);
      fields[i].dispatchEvent(new Event('input', { bubbles: true }));
    });
  })()`);
  await wait(50);
}

async function assertClosedAndFocused() {
  await until("!document.querySelector('.wh-modal')", "fechar modal");
  await until(
    "document.activeElement === window.__testTrigger && window.__testTrigger.isConnected",
    "restaurar foco",
  );
}

async function assertFieldsEmpty() {
  assert.deepEqual(
    await evaluate("[...document.querySelectorAll('.wh-modal-input')].map(e => e.value)"),
    ["", "", ""],
  );
}

try {
  process.env.VITE_WHATSAPP_WEBHOOK = "https://webhook.invalid/test";
  server = await createServer({
    root: process.cwd(),
    cacheDir: path.join(temp, "vite-cache"),
    logLevel: "silent",
    server: { host: "127.0.0.1", port: 0 },
  });
  await server.listen();
  const base = `http://127.0.0.1:${server.httpServer.address().port}/`;

  chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--disable-component-update",
      "--disable-sync",
      "--disable-default-apps",
      "--metrics-recording-only",
      "--no-proxy-server",
      "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost",
      "--remote-debugging-port=0",
      `--user-data-dir=${path.join(temp, "profile")}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const portFile = path.join(temp, "profile", "DevToolsActivePort");
  for (let i = 0; i < 150 && !existsSync(portFile); i++) await wait(100);
  if (!existsSync(portFile)) throw new Error("Chrome não iniciou o DevTools.");
  const debugPort = readFileSync(portFile, "utf8").split(/\r?\n/)[0];
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
  const page = targets.find((target) => target.type === "page");
  if (!page) throw new Error("A página de teste não foi encontrada.");
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const task = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) task.reject(new Error(message.error.message));
      else task.resolve(message.result);
    } else if (message.method === "Fetch.requestPaused") {
      const { requestId, request } = message.params;
      const method = request.url.startsWith(base) ? "Fetch.continueRequest" : "Fetch.failRequest";
      const params = method === "Fetch.continueRequest"
        ? { requestId }
        : { requestId, errorReason: "BlockedByClient" };
      command(method, params).catch((error) => interceptionErrors.push(error.message));
    } else if (message.method === "Runtime.exceptionThrown") {
      pageErrors.push(message.params.exceptionDetails.text);
    }
  };
  await command("Page.enable");
  await command("Runtime.enable");
  await command("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await command("Page.addScriptToEvaluateOnNewDocument", {
    source: `
      if (location.hostname === '127.0.0.1') {
        const lang = new URLSearchParams(location.search).get('testLang');
        localStorage.setItem('lang', lang);
        if (new URLSearchParams(location.search).has('noConsent')) {
          localStorage.removeItem('cookieConsent');
        } else {
          localStorage.setItem('cookieConsent', JSON.stringify({necessary:true,analytics:false,marketing:false}));
        }
        localStorage.setItem('wh_leads', 'test-sentinel');
        window.__writes = 0; window.__fetches = []; window.__calls = []; window.__blockPopup = true;
        window.dataLayer = [{event:'test-sentinel'}];
        const write = Storage.prototype.setItem;
        Storage.prototype.setItem = function(key, value) {
          if (key === 'wh_leads') window.__writes++;
          return write.call(this, key, value);
        };
        window.fetch = (...args) => {
          window.__fetches.push(String(args[0]));
          return Promise.reject(new Error('Rede externa bloqueada no teste'));
        };
        window.open = (url, target) => {
          const call = {url, target, active:navigator.userActivation.isActive, popup:null};
          window.__calls.push(call);
          if (window.__blockPopup) return null;
          call.popup = {opener:window, location:{href:''}};
          return call.popup;
        };
      }
    `,
  });

  for (const lang of ["pt", "en"]) {
    await command("Page.navigate", { url: `${base}?testLang=${lang}` });
    await until(
      `document.documentElement.lang === ${JSON.stringify(lang)} && Boolean(document.querySelector('.whatsapp-float:not(.whatsapp-float--top)'))`,
      `aplicação ${lang}`,
    );
    await openModal();
    assert.equal(
      await evaluate("document.querySelector('.wh-modal').getAttribute('aria-labelledby')"),
      await evaluate("document.querySelector('.wh-modal-title').id"),
    );
    const skipHelp = await evaluate("document.querySelector('#wh-skip-subject').textContent");
    assert.ok(lang === "pt" ? skipHelp.includes("assunto") : skipHelp.includes("subject"));
    assert.equal(
      await evaluate("document.querySelector('.wh-btn-ghost').getAttribute('aria-describedby')"),
      "wh-skip-subject",
    );

    await evaluate("document.querySelector('.wh-modal-close').focus()");
    await key("Tab", true);
    assert.equal(await evaluate("document.activeElement.classList.contains('wh-btn-ghost')"), true);
    await key("Tab");
    assert.equal(await evaluate("document.activeElement.classList.contains('wh-modal-close')"), true);
    await evaluate("document.querySelector('header button').focus()");
    assert.equal(await evaluate("document.activeElement.classList.contains('wh-modal-input')"), true);

    await fill(["Nome Exemplo", "Empresa Exemplo", "Assunto Exemplo"]);
    await evaluate("document.querySelector('.wh-modal-close').focus()");
    await key("Tab", true);
    assert.equal(await evaluate("document.activeElement.classList.contains('wh-btn-primary')"), true);
    await key("Tab");
    assert.equal(await evaluate("document.activeElement.classList.contains('wh-modal-close')"), true);
    await key("Escape");
    await assertClosedAndFocused();
    await openModal();
    await assertFieldsEmpty();
    await fill(["Nome Exemplo", "Empresa Exemplo", "Assunto Exemplo"]);
    await activate(".wh-btn-primary");
    assert.equal(await evaluate("Boolean(document.querySelector('[role=alert]'))"), true);
    await evaluate("void (window.__previousAlert = document.querySelector('.wh-modal [role=alert]'))");
    await activate(".wh-btn-primary");
    assert.equal(
      await evaluate("window.__previousAlert !== document.querySelector('.wh-modal [role=alert]')"),
      true,
      "cada bloqueio deve inserir um novo alerta",
    );
    assert.deepEqual(
      await evaluate("[...document.querySelectorAll('.wh-modal-input')].map(e => e.value)"),
      ["Nome Exemplo", "Empresa Exemplo", "Assunto Exemplo"],
    );
    const alertText = await evaluate("document.querySelector('.wh-modal [role=alert]').textContent");
    assert.ok(lang === "pt" ? alertText.includes("novamente") : alertText.includes("again"));

    await evaluate("window.__blockPopup = false");
    await activate(".wh-btn-primary");
    await assertClosedAndFocused();
    let call = await evaluate("window.__calls.at(-1)");
    assert.equal(call.url, "");
    assert.equal(call.target, "_blank");
    assert.equal(call.active, true);
    assert.equal(call.popup.opener, null);
    let destination = new URL(call.popup.location.href);
    assert.equal(destination.origin, "https://wa.me");
    assert.ok(destination.searchParams.get("text").includes("Nome Exemplo"));
    assert.ok(destination.searchParams.get("text").includes("Assunto Exemplo"));

    await openModal();
    await assertFieldsEmpty();
    await fill(["Nome Exemplo", "Empresa Exemplo", "Assunto Exemplo"]);
    await activate(".wh-btn-ghost");
    await assertClosedAndFocused();
    call = await evaluate("window.__calls.at(-1)");
    destination = new URL(call.popup.location.href);
    const skipMessage = destination.searchParams.get("text");
    assert.ok(skipMessage.includes("Assunto Exemplo"));
    assert.ok(!skipMessage.includes("Nome Exemplo") && !skipMessage.includes("Empresa Exemplo"));

    await openModal();
    await fill(["Nome Exemplo", "", ""]);
    await activate(".wh-modal-close");
    await assertClosedAndFocused();
    await openModal();
    await assertFieldsEmpty();
    await fill(["Nome Exemplo", "", ""]);
    await evaluate("document.querySelector('.wh-modal-overlay').click()");
    await assertClosedAndFocused();
    await openModal();
    await assertFieldsEmpty();

    await evaluate("window.__blockPopup = true");
    await activate(".wh-btn-ghost");
    for (const [width, height] of [[320, 240], [390, 844], [768, 800], [1280, 800]]) {
      await command("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });
      const geometry = await evaluate(`(() => {
        const modal = document.querySelector('.wh-modal');
        const rect = modal.getBoundingClientRect();
        return { top:rect.top, bottom:rect.bottom, left:rect.left, right:rect.right,
          width:innerWidth, height:innerHeight, scroll:modal.scrollHeight, client:modal.clientHeight };
      })()`);
      assert.ok(
        geometry.top >= -1 && geometry.bottom <= geometry.height + 1 &&
        geometry.left >= -1 && geometry.right <= geometry.width + 1 &&
        (height !== 240 || geometry.scroll > geometry.client),
        `modal deve caber e permitir rolagem: ${JSON.stringify(geometry)}`,
      );
    }
    await key("Escape");
    await assertClosedAndFocused();
    await command("Emulation.clearDeviceMetricsOverride");
    assert.equal(await evaluate("window.__writes"), 0);
    assert.equal(await evaluate("localStorage.getItem('wh_leads')"), "test-sentinel");
    assert.equal(await evaluate("window.dataLayer.length"), 1);
    assert.deepEqual(await evaluate("window.__fetches"), []);
    console.log(`${lang}: modal, foco, bloqueio, limpeza, pular e responsividade OK`);
  }

  await command("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 568,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await command("Page.navigate", { url: `${base}?testLang=pt&noConsent=1` });
  await until(
    "Boolean(document.querySelector('.whatsapp-float:not(.whatsapp-float--top)'))",
    "aplicação sem consentimento",
  );
  assert.equal(await evaluate("Boolean(document.querySelector('.cookie-consent-overlay'))"), false);
  await openModal();
  await wait(1400);
  assert.equal(
    await evaluate("Boolean(document.querySelector('.cookie-consent-overlay'))"),
    false,
    "banner deve aguardar o fechamento do modal",
  );
  assert.equal(await evaluate("document.activeElement.classList.contains('wh-modal-input')"), true);
  await key("Tab");
  assert.equal(
    await evaluate("document.activeElement === document.querySelectorAll('.wh-modal-input')[1]"),
    true,
  );
  await key("Tab", true);
  assert.equal(
    await evaluate("document.activeElement === document.querySelector('.wh-modal-input')"),
    true,
  );
  await key("Escape");
  await assertClosedAndFocused();
  await until("Boolean(document.querySelector('.cookie-consent-overlay'))", "banner adiado");
  await wait(600);
  assert.equal(await evaluate("document.activeElement === window.__testTrigger"), true);
  for (const [width, height] of [[320, 240], [320, 568], [1280, 800]]) {
    await command("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: 1, mobile: width < 768,
    });
    assert.equal(
      await evaluate(`(() => {
        const button = document.querySelector('.whatsapp-float');
        const rect = button.getBoundingClientRect();
        return button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
      })()`),
      true,
      `banner não deve cobrir o botão flutuante em ${width}x${height}`,
    );
    for (const selector of [".btn-secondary", ".btn-settings", ".btn-primary"]) {
      const state = await evaluate(`(() => {
          const button = document.querySelector(${JSON.stringify(".cookie-actions " + selector)});
          button.scrollIntoView({block:'nearest', behavior:'instant'});
          const rect = button.getBoundingClientRect();
          const floating = document.querySelector('.whatsapp-float').getBoundingClientRect();
          const overlaps = rect.left < floating.right && rect.right > floating.left &&
            rect.top < floating.bottom && rect.bottom > floating.top;
          return { overlaps, hit: button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)),
            rect:rect.toJSON(), floating:floating.toJSON() };
        })()`);
      assert.ok(
        !state.overlaps && state.hit,
        `opção ${selector} deve estar acessível em ${width}x${height}: ${JSON.stringify(state)}`,
      );
    }
  }
  await activate(".cookie-actions .btn-secondary");
  assert.equal(await evaluate("Boolean(document.querySelector('.cookie-consent-overlay'))"), false);
  assert.deepEqual(
    await evaluate("JSON.parse(localStorage.getItem('cookieConsent'))"),
    { necessary: true, analytics: false, marketing: false },
  );
  console.log("Banner adiado, foco e consentimento necessário OK");

  await evaluate("window.dispatchEvent(new Event('openCookieConsent'))");
  await until("Boolean(document.querySelector('.cookie-preferences'))", "preferências");
  await evaluate("document.querySelectorAll('.preference-label')[1].click()");
  assert.equal(await evaluate("document.querySelectorAll('.preference-label input')[1].checked"), true);
  await openModal();
  assert.equal(await evaluate("Boolean(document.querySelector('.cookie-consent-overlay'))"), false);
  await key("Escape");
  await assertClosedAndFocused();
  await until("Boolean(document.querySelector('.cookie-preferences'))", "preferências retomadas");
  assert.equal(await evaluate("document.querySelectorAll('.preference-label input')[1].checked"), true);
  await activate(".cookie-actions .btn-primary");
  assert.deepEqual(
    await evaluate("JSON.parse(localStorage.getItem('cookieConsent'))"),
    { necessary: true, analytics: true, marketing: false },
  );
  await evaluate("window.dispatchEvent(new Event('openCookieConsent'))");
  await until("Boolean(document.querySelector('.cookie-preferences'))", "reabrir preferências");
  await activate(".cookie-actions .btn-secondary");
  await activate(".cookie-actions .btn-primary");
  assert.deepEqual(
    await evaluate("JSON.parse(localStorage.getItem('cookieConsent'))"),
    { necessary: true, analytics: true, marketing: true },
  );
  console.log("Preferências personalizadas preservadas durante o modal OK");
  await command("Emulation.clearDeviceMetricsOverride");

  await openModal();
  await evaluate("window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'})");
  await until(
    "document.scrollingElement.scrollTop >= document.scrollingElement.scrollHeight - document.scrollingElement.clientHeight - 2",
    "rolagem até o fim",
  );
  await wait(250);
  await key("Escape");
  await until("!document.querySelector('.wh-modal')", "fechar no fim da página");
  await until(
    "document.activeElement === document.querySelector('.whatsapp-float--top')",
    "foco alternativo no botão voltar ao topo",
  );
  assert.equal(await evaluate("window.__testTrigger.isConnected"), false);
  console.log("Foco alternativo ao fechar no fim da página OK");

  await evaluate("window.scrollTo({top: 0, behavior: 'instant'})");
  await until(
    "Boolean(document.querySelector('.whatsapp-float:not(.whatsapp-float--top)'))",
    "retorno ao início",
  );
  await openModal();
  await evaluate("window.__testTrigger.remove()");
  await key("Escape");
  await until("!document.querySelector('.wh-modal')", "fechar sem acionador");
  await until(
    "document.activeElement === document.querySelector('header button.logo')",
    "foco alternativo no cabeçalho",
  );
  assert.equal(await evaluate("window.__writes"), 0);
  assert.equal(await evaluate("localStorage.getItem('wh_leads')"), "test-sentinel");
  assert.equal(await evaluate("window.dataLayer.length"), 1);
  assert.deepEqual(await evaluate("window.__fetches"), []);
  console.log("Foco alternativo sem botão flutuante OK");

  assert.deepEqual(pageErrors, [], "Exceções não tratadas na página");
  assert.deepEqual(interceptionErrors, [], "Falhas na interceptação de rede");
  console.log("Navegação externa e abertura do WhatsApp foram simuladas.");
} catch (error) {
  testFailure = error;
} finally {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.close();
  }
  if (chrome && chrome.exitCode === null) {
    chrome.kill();
    for (let i = 0; i < 100 && chrome.exitCode === null; i++) await wait(100);
  }
  if (server) await server.close();
  try {
    rmSync(temp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch (error) {
    console.error(`Não foi possível remover o perfil temporário ${temp}: ${error.message}`);
    if (!testFailure) testFailure = error;
  }
}
if (testFailure) throw testFailure;
