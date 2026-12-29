import React, { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import BackToTop from "./BackToTop.jsx";
import { roleTerms } from "../config/whatsappRoles";
import "./whatsapp.css";

const PHONE = "5535997714779"; // número em formato internacional sem +

export default function WhatsAppFloat() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [sending, setSending] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    if (open && nameRef.current) nameRef.current.focus();
  }, [open]);

  useEffect(() => {
    const checkBottom = () => {
      const scroller = document.scrollingElement;
      if (!scroller) return;
      const scrollableHeight = scroller.scrollHeight - scroller.clientHeight;
      setIsAtBottom(
        scrollableHeight > 1 && scroller.scrollTop >= scrollableHeight - 2,
      );
    };

    checkBottom();
    window.addEventListener("scroll", checkBottom, { passive: true });
    window.addEventListener("resize", checkBottom);
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(checkBottom);
    if (observer) observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", checkBottom);
      window.removeEventListener("resize", checkBottom);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  const defaultMessage = t("whatsapp-initial-message");

  function formatMessage(nameVal, companyVal, subjectVal) {
    const greet = t("whatsapp-greeting");
    const tail = t("whatsapp-tail");
    const subjectPrefix = t("whatsapp-tail-subject-prefix");
    const subjectLabel = t("whatsapp-subject-label-prefix");
    const verbIm = t("whatsapp-verb-im");
    const verbRep = t("whatsapp-verb-represents");
    const andWork = t("whatsapp-and-work");
    const andWorkAs = t("whatsapp-and-work-as");

    const normalize = (v) =>
      String(v || "")
        .replace(/[()]/g, "")
        .replace(/[\u2013\u2014\-]+/g, ",")
        .replace(/\s*,\s*/g, ", ")
        .replace(/\s{2,}/g, " ")
        .trim()
        .replace(/^,|,$/g, "");

    const cleanName = normalize(nameVal)
      .replace(/[:]\s*$/, "")
      .replace(/^(meu nome é|sou)\s+/i, "");
    const cleanCompany = normalize(companyVal);
    // preserve any leading article the user typed (ex: 'do lar')
    const articleMatch = cleanCompany.match(/^(da|do|de|na|no|a|o)\b\s*/i);
    const leadingArticle = articleMatch ? articleMatch[0].trim() : "";
    const companyStripped = articleMatch
      ? cleanCompany.replace(articleMatch[0], "").trim()
      : cleanCompany;
    const companyBase = companyStripped;

    // detectar se o campo informado parece ser um cargo/posição (recrutamento / RH / agência / hiring)
    // Usamos uma combinação: termos configuráveis, sufixos comuns e heurísticas (identificadores jurídicos e capitalização)
    const escapeRegex = (s) =>
      String(s || "").replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
    const roleRegex = new RegExp(
      "\\b(" + roleTerms.map((t) => escapeRegex(t)).join("|") + ")\\b",
      "i",
    );

    const corporateIndicators = [
      "ltda",
      "s/a",
      "sa",
      "eireli",
      "me",
      "lt",
      "empresa",
      "companhia",
      "company",
      "inc",
      "llc",
      "holdings",
      "holding",
      "group",
    ];

    const hasCorporateIndicator = (s) =>
      corporateIndicators.some((ind) =>
        new RegExp("\\b" + escapeRegex(ind) + "\\b", "i").test(s),
      );

    const looksLikeCompanyByCapitalization = (s) => {
      const words = String(s || "")
        .split(/\s+/)
        .filter(Boolean);
      const cap = words.filter((w) => /^[A-ZÀ-Ÿ]/.test(w));
      return cap.length >= Math.min(2, Math.max(1, words.length));
    };

    const looksLikeRoleBySuffix = (s) =>
      /\b(ista|dor|ora|eiro|ante|ente|ador|or|manager|lead|engineer|analyst|developer|coordenador|gerente|director|especialista|owner|founder|proprietario|empreendedor|consultor)\b/i.test(
        s,
      );

    const looksLikePersonByName = (s) => {
      if (!s) return false;
      const words = String(s || "")
        .split(/\s+/)
        .filter(Boolean);
      if (words.length === 0 || words.length > 2) return false;
      // each word starts with uppercase and has at least 2 letters (simple heuristic)
      return words.every((w) => /^[A-ZÀ-Ý][a-zà-ÿ]{1,}$/.test(w));
    };

    // heurística principal
    let isRole =
      roleRegex.test(companyBase) || looksLikeRoleBySuffix(companyBase);

    // se houver um padrão 'cargo - empresa' ou 'cargo / empresa', detecte e force isRole
    if (!isRole && /[-–—\/|,]/.test(companyBase)) {
      const parts = companyBase
        .split(/[-–—\/|,]/)
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.length >= 2) {
        const left = parts[0];
        const right = parts.slice(1).join(" ");
        if (roleRegex.test(left) || looksLikeRoleBySuffix(left)) {
          // se a direita parece com uma empresa, tratamos como cargo+empresa
          if (
            hasCorporateIndicator(right) ||
            looksLikeCompanyByCapitalization(right) ||
            right.length > left.length
          ) {
            isRole = true;
          }
        }
      }
    }

    // build tail: prefer subject if provided, otherwise default tail
    const cleanSubject = String(subjectVal || "")
      .replace(/[()]/g, "")
      .replace(/[\u2013\u2014\-]+/g, ",")
      .replace(/\s*,\s*/g, ", ")
      .replace(/\s{2,}/g, " ")
      .trim()
      .replace(/^,|,$/g, "");

    // Evita duplicação: se o usuário colou o texto padrão ou incluiu o próprio prefixo/label,
    // removemos o prefixo/tail redundante antes de montar a frase.
    let tailToUse;
    if (cleanSubject) {
      const subjLower = cleanSubject.toLowerCase();
      const prefixLower = String(subjectPrefix || "").toLowerCase();
      const tailLower = String(tail || "").toLowerCase();

      // remova o prefixo ou o rótulo ('Assunto:' / 'Subject:') do início, se presente
      const startRe = new RegExp(
        `^(${escapeRegex(subjectPrefix)}|${escapeRegex(subjectLabel)})\\s*`,
        "i",
      );
      let subjectShort = cleanSubject.replace(startRe, "").trim();
      // remova ponto final extra
      subjectShort = subjectShort.replace(/\.+$/g, "").trim();

      // se o texto é igual ao tail completo ou já contém o tail, tratamos como ausência para evitar repetição
      if (
        subjLower === tailLower ||
        subjLower.includes(tailLower) ||
        subjectShort === ""
      ) {
        tailToUse = tail;
      } else {
        // exibir o texto do campo assunto de forma natural, sem rótulo
        tailToUse = `${subjectShort}.`;
      }
    } else {
      tailToUse = tail;
    }

    // helper: remove conectores redundantes no começo de um restante (ex.: 'na empresa Bassamar' -> 'Bassamar')
    const leadingConnectors = [
      "na empresa",
      "na companhia",
      "na",
      "no",
      "em",
      "da",
      "do",
      "de",
      "at the",
      "at",
      "in",
      "the",
      "empresa",
      "company",
    ];
    const leadingRe = new RegExp(
      `^(?:${leadingConnectors.map((c) => escapeRegex(c)).join("|")})\\b[\\s,:-–—]*`,
      "i",
    );

    const cleanOutput = (s) => {
      if (!s) return s;
      // remove repetições consecutivas de palavras (ex.: 'na na' -> 'na') usando Unicode-aware regex
      try {
        s = s.replace(/(\b[\p{L}\p{N}._@]+)(?:\s+\1)+/giu, "$1");
      } catch (e) {
        // fallback simples se o engine não suportar \p
        s = s.replace(/(\b[A-Za-z0-9_@]+)(?:\s+\1)+/gi, "$1");
      }
      // normalizar espaços e antes de pontuação
      s = s
        .replace(/\s{2,}/g, " ")
        .replace(/\s+([,.!?;:])/g, "$1")
        .trim();
      return s;
    };

    // Constrói mensagem com variantes mais naturais em PT/EN
    const capitalize = (s) =>
      String(s || "").replace(/(^|\s)\S/g, (l) => l.toUpperCase());

    const choosePTArticle = (s) => {
      if (!s) return "";
      const w = String(s || "")
        .toLowerCase()
        .trim();
      // common feminine endings -> 'da'
      if (/(a|ção|dade|agem|tude|ez)$/i.test(w)) return "da";
      // common masculine endings -> 'do'
      if (/(o|or|al|el|il|um|us|mento|ismo)$/i.test(w)) return "do";
      // fallback: no article
      return "";
    };

    const isPt = ((i18n && i18n.language) || "").toLowerCase().startsWith("pt");

    // templates com placeholders: {name}, {role}, {company}, {subject}
    const templates = {
      pt: [
        "{greet} {verbIm} {name}, {role} — {company}. {subject}",
        "{greet} {verbIm} {name}, sou {role} — {company}. {subject}",
        "{greet} {verbIm} {name} — {role} da {company}. {subject}",
        "{greet} {verbIm} {name}, represento {company} como {role}. {subject}",
        "{greet} {verbIm} {name} ({role} — {company}). {subject}",
      ],
      pt_informal_role: [
        "{greet} {verbIm} {name}, {role} — {company}. {subject}",
        "{greet} {name} aqui, sou {role} — {company}. {subject}",
        "{greet} {name}, trabalho como {role} na {company}. {subject}",
      ],
      pt_informal_company: [
        "{greet} {name} aqui, trabalho na {company}. {subject}",
        "{greet} {name} — da {company}. {subject}",
        "{greet} {name}, sou da {company}. {subject}",
      ],
      pt_informal_person: [
        "{greet} {name} — {company}. {subject}",
        "{greet} {name} aqui, tudo bem? {subject}",
        "{greet} {name} aqui — posso falar rapidinho? {subject}",
      ],
      pt_no_role: [
        "{greet} {verbIm} {name}, represento {company}. {subject}",
        "{greet} {verbIm} {name} — {company}. {subject}",
        "{greet} {verbIm} {name}, da {company}. {subject}",
      ],
      en_informal_role: [
        "{greet} {verbIm} {name}, {role} — {company}. {subject}",
        "{greet} {name} here, I'm {role} at {company}. {subject}",
        "{greet} {name}, I work as {role} at {company}. {subject}",
      ],
      en_informal_company: [
        "{greet} {name} here, I work at {company}. {subject}",
        "{greet} {name} — {company}. {subject}",
        "{greet} {name}, I'm with {company}. {subject}",
      ],
      en_informal_person: [
        "{greet} {name} here — {subject}",
        "{greet} {name} — Hi! {subject}",
      ],
      en: [
        "{greet} {verbIm} {name}, I'm {role} at {company}. {subject}",
        "{greet} {verbIm} {name}, {role} at {company}. {subject}",
        "{greet} {verbIm} {name} — {role} from {company}. {subject}",
        "{greet} {verbIm} {name}, I represent {company} as {role}. {subject}",
        "{greet} {verbIm} {name} ({role} — {company}). {subject}",
      ],
      en_no_role: [
        "{greet} {verbIm} {name}, I represent {company}. {subject}",
        "{greet} {verbIm} {name} — {company}. {subject}",
        "{greet} {verbIm} {name}, from {company}. {subject}",
      ],
    };

    const chooseTemplate = (isPt, seed, poolKey) => {
      let pool;
      if (poolKey && templates[poolKey]) pool = templates[poolKey];
      else pool = isPt ? templates.pt : templates.en;
      if (!pool || pool.length === 0)
        return "{greet} {verbIm} {name} {company}. {subject}";
      // deterministic-ish choice using seed (string)
      let idx = 0;
      try {
        let n = 0;
        for (let i = 0; i < (seed || "").length; i++)
          n = (n * 31 + seed.charCodeAt(i)) % 100000;
        idx = n % pool.length;
      } catch (e) {
        idx = Math.floor(Math.random() * pool.length);
      }
      return pool[idx];
    };

    const fillTemplate = (tpl, vars) => {
      return tpl.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, k) =>
        (vars[k] || "").trim(),
      );
    };

    let message = "";
    if (cleanName && companyBase) {
      // se companyBase contém um cargo e também um nome de empresa, separe-os
      if (isRole) {
        const m = companyBase.match(roleRegex);
        const roleMatched = m ? m[0].trim() : null;
        let remaining = roleMatched
          ? companyBase
              .replace(new RegExp(roleMatched, "i"), "")
              .replace(/^[,\-–—\s]+/, "")
              .trim()
          : "";

        // remover conectores que o usuário já tenha colocado no campo (ex.: 'na', 'na empresa', 'at')
        if (remaining) remaining = remaining.replace(leadingRe, "").trim();

        if (roleMatched && remaining) {
          const roleClean = capitalize(roleMatched);
          const remClean = remaining.replace(leadingRe, "");
          const subjectForTpl = String(tailToUse || "")
            .replace(/[.]+$/g, "")
            .trim();
          const poolKey = isPt ? "pt_informal_role" : "en_informal_role";
          const tpl = chooseTemplate(
            isPt,
            roleMatched + cleanName + companyBase + subjectForTpl,
            poolKey,
          );
          // company: prefer keeping user's leading article; otherwise try heuristics for PT
          const companyPretty = capitalize(remClean);
          const companyWithArticle = leadingArticle
            ? `${leadingArticle} ${companyPretty}`
            : isPt
              ? choosePTArticle(remClean)
                ? `${choosePTArticle(remClean)} ${companyPretty}`
                : companyPretty
              : companyPretty;
          message = fillTemplate(tpl, {
            greet,
            verbIm,
            name: capitalize(cleanName),
            role: roleClean,
            company: companyWithArticle,
            subject: subjectForTpl,
          });
        }
      }

      if (!message) {
        const subjectForTpl = String(tailToUse || "")
          .replace(/[.]+$/g, "")
          .trim();
        const roleVar = isRole
          ? capitalize(companyBase.match(roleRegex)?.[0] || "")
          : "";
        const companyVar = isRole
          ? capitalize(
              companyBase
                .replace(new RegExp(roleVar, "i"), "")
                .replace(leadingRe, "")
                .trim(),
            )
          : capitalize(companyBase);
        // determine entity: role / person / company
        const entityType = isRole
          ? "role"
          : looksLikePersonByName(companyBase)
            ? "person"
            : "company";
        const tplKey =
          entityType === "role"
            ? isPt
              ? "pt_informal_role"
              : "en_informal_role"
            : entityType === "person"
              ? isPt
                ? "pt_informal_person"
                : "en_informal_person"
              : isPt
                ? "pt_informal_company"
                : "en_informal_company";
        const tpl = chooseTemplate(
          isPt,
          cleanName + companyBase + subjectForTpl,
          tplKey,
        );
        // if role is detected but not separated, try to use roleVar/companyVar
        const companyPretty = companyVar || capitalize(companyBase);
        const companyWithArticle = leadingArticle
          ? `${leadingArticle} ${companyPretty}`
          : isPt
            ? choosePTArticle(companyPretty)
              ? `${choosePTArticle(companyPretty)} ${companyPretty}`
              : companyPretty
            : companyPretty;
        message = fillTemplate(tpl, {
          greet,
          verbIm,
          name: capitalize(cleanName),
          role: roleVar || (isRole ? capitalize(companyBase) : ""),
          company: companyWithArticle,
          subject: subjectForTpl,
        });
      }
    } else if (cleanName) {
      const subjectForTpl = String(tailToUse || "")
        .replace(/[.]+$/g, "")
        .trim();
      message = subjectForTpl
        ? isPt
          ? `${greet} ${capitalize(cleanName)}, ${subjectForTpl}`
          : `${greet} ${capitalize(cleanName)}, ${subjectForTpl}`
        : isPt
          ? `${greet} ${capitalize(cleanName)}, tudo bem?`
          : `${greet} ${capitalize(cleanName)}, hi!`;
    } else if (companyBase) {
      const subjectForTpl = String(tailToUse || "")
        .replace(/[.]+$/g, "")
        .trim();
      const entityType = isRole
        ? "role"
        : looksLikePersonByName(companyBase)
          ? "person"
          : "company";
      const tplKey =
        entityType === "role"
          ? isPt
            ? "pt_informal_role"
            : "en_informal_role"
          : entityType === "person"
            ? isPt
              ? "pt_informal_person"
              : "en_informal_person"
            : isPt
              ? "pt_informal_company"
              : "en_informal_company";
      const tpl = chooseTemplate(isPt, companyBase + subjectForTpl, tplKey);
      const companyPretty = capitalize(companyBase);
      const companyWithArticle = leadingArticle
        ? `${leadingArticle} ${companyPretty}`
        : isPt
          ? choosePTArticle(companyPretty)
            ? `${choosePTArticle(companyPretty)} ${companyPretty}`
            : companyPretty
          : companyPretty;
      message = fillTemplate(tpl, {
        greet,
        verbIm,
        name: "",
        role: "",
        company: companyWithArticle,
        subject: subjectForTpl,
      });
    } else {
      message = `${greet} ${tailToUse}`;
    }

    return cleanOutput(message);
  }

  function getUtmParams() {
    try {
      const s = window.location.search.replace(/^\?/, "");
      return Object.fromEntries(new URLSearchParams(s));
    } catch (e) {
      return {};
    }
  }

  function collectMeta() {
    return {
      page: window.location.href,
      referrer: document.referrer || null,
      utm: getUtmParams(),
      timestamp: new Date().toISOString(),
    };
  }

  async function submitLead(payload) {
    // save locally as backup
    try {
      const existing = JSON.parse(localStorage.getItem("wh_leads") || "[]");
      existing.unshift(payload);
      localStorage.setItem("wh_leads", JSON.stringify(existing.slice(0, 200)));
    } catch (err) {
      console.warn("whatsapp: failed saving local lead", err);
    }

    // optionally post to remote webhook if configured (Vite env: VITE_WHATSAPP_WEBHOOK)
    const webhook = import.meta.env.VITE_WHATSAPP_WEBHOOK;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (err) {
        console.warn("whatsapp: webhook post failed", err);
      }
    }
  }

  function buildUrl(msg) {
    const encoded = encodeURIComponent(msg);
    return `https://wa.me/${PHONE}?text=${encoded}`;
  }

  function handleOpen(e) {
    e.preventDefault();
    // open modal optional
    setOpen(true);
    // tracking
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "whatsapp_click", method: "open_modal" });
    } catch (err) {
      console.log("whatsapp: open modal", err);
    }
  }

  function handleSkip() {
    // open whatsapp with default message (cleaned)
    const msg = formatMessage(null, null, subject.trim() || null);
    const url = buildUrl(msg);
    const meta = collectMeta();
    const payload = {
      method: "skip",
      name: null,
      company: null,
      subject: subject.trim() || null,
      message: msg,
      meta,
    };
    // tracking
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "whatsapp_click", ...payload });
    // persist and optionally send
    submitLead(payload).catch(() => {});
    window.open(url, "_blank", "noopener");
    setOpen(false);
    // limpar campos após ação
    setName("");
    setCompany("");
    setSubject("");
  }

  function handleSend() {
    // build a friendly message replacing placeholders when possible
    const msg = formatMessage(
      name.trim() || null,
      company.trim() || null,
      subject.trim() || null,
    );
    const url = buildUrl(msg);
    const meta = collectMeta();
    const payload = {
      method: "send_with_details",
      name: name.trim() || null,
      company: company.trim() || null,
      subject: subject.trim() || null,
      message: msg,
      meta,
    };
    // tracking
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "whatsapp_click", ...payload });
    // persist and optionally send
    setSending(true);
    submitLead(payload)
      .catch(() => {})
      .finally(() => {
        // abrir whatsapp e fechar modal com pequeno delay para o usuário ver o feedback
        window.open(url, "_blank", "noopener");
        setTimeout(() => {
          setOpen(false);
          setSending(false);
          setName("");
          setCompany("");
          setSubject("");
        }, 600);
      });
  }

  return (
    <div className="whatsapp-wrapper" aria-hidden={false}>
      {isAtBottom && !open ? (
        <BackToTop />
      ) : (
        <button
          type="button"
          onClick={handleOpen}
          className="whatsapp-float"
          aria-label={t("whatsapp-title")}
          title={t("whatsapp-title")}
        >
          <span className="wh-tooltip" role="tooltip">
            {t("whatsapp-tooltip")}
          </span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              fill="#fff"
              d="M20.52 3.48A11.91 11.91 0 0012 0C5.37 0 .01 5.36.01 12a11.9 11.9 0 001.9 6.27L0 24l5.9-1.94A11.95 11.95 0 0012 24c6.63 0 12-5.36 12-12 0-3.2-1.24-6.2-3.48-8.52zM12 21.6c-1.73 0-3.42-.45-4.92-1.3l-.35-.2-3.5 1.15 1.18-3.4-.22-.36A9.6 9.6 0 012.4 12c0-5.31 4.29-9.6 9.6-9.6S21.6 6.69 21.6 12 17.31 21.6 12 21.6z"
            />
            <path
              fill="#fff"
              d="M17.1 14.1c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.34.22-.63.07-.3-.15-1.14-.42-2.17-1.33-.8-.72-1.34-1.61-1.5-1.9-.16-.3-.02-.46.12-.61.12-.12.27-.32.4-.48.13-.17.17-.28.27-.47.1-.2.03-.37-.02-.52-.05-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.06 2.86 1.21 3.06.15.2 2.09 3.37 5.06 4.73 2.97 1.36 2.97.91 3.51.85.54-.06 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.08-.13-.27-.2-.57-.35z"
            />
          </svg>
          <span className="wh-pulse" aria-hidden="true"></span>
        </button>
      )}

      {open && (
        <div className="wh-modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="wh-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="wh-modal-close"
              onClick={() => setOpen(false)}
              aria-label={
                t("whatsapp-modal-close") ||
                (i18n &&
                i18n.language &&
                i18n.language.toLowerCase().startsWith("pt")
                  ? "Fechar"
                  : "Close")
              }
              title={
                t("whatsapp-modal-close") ||
                (i18n &&
                i18n.language &&
                i18n.language.toLowerCase().startsWith("pt")
                  ? "Fechar"
                  : "Close")
              }
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              <span className="wh-modal-close-fallback" aria-hidden="true">
                ×
              </span>
            </button>
            <h3 className="wh-modal-title">{t("whatsapp-modal-title")}</h3>
            <div className="wh-modal-grid two-col">
              <input
                ref={nameRef}
                className="wh-modal-input"
                placeholder={`${t("whatsapp-modal-name-placeholder")} — ${t(
                  "whatsapp-example-name",
                )}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label={t("whatsapp-modal-name-placeholder")}
              />
              <input
                className="wh-modal-input"
                placeholder={`${t(
                  "whatsapp-modal-company-placeholder",
                )} — ${t("whatsapp-example-company")}`}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                aria-label={t("whatsapp-modal-company-placeholder")}
              />
            </div>
            <div style={{ marginTop: 8 }}>
              <input
                className="wh-modal-input"
                placeholder={`${t(
                  "whatsapp-modal-subject-placeholder",
                )} — ${t("whatsapp-example-subject")}`}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                aria-label={t("whatsapp-modal-subject-placeholder")}
              />
              <div
                className={
                  "wh-helper " +
                  (sending
                    ? "ok"
                    : !(name.trim() || company.trim() || subject.trim())
                      ? "warn"
                      : "ok")
                }
                aria-hidden={false}
                aria-live="polite"
              >
                {sending
                  ? t("whatsapp-modal-sending")
                  : !(name.trim() || company.trim() || subject.trim())
                    ? t("whatsapp-modal-require-one")
                    : t("whatsapp-modal-helper")}
              </div>
            </div>
            <div className="wh-modal-actions">
              <button
                className="wh-btn wh-btn-ghost wh-btn-ghost--accent"
                onClick={handleSkip}
                disabled={sending}
                aria-label={t("whatsapp-modal-skip")}
                title={t("whatsapp-modal-skip")}
              >
                {t("whatsapp-modal-skip")}
              </button>
              <button
                className="wh-btn wh-btn-primary"
                onClick={handleSend}
                disabled={
                  sending || !(name.trim() || company.trim() || subject.trim())
                }
                aria-label={t("whatsapp-modal-send")}
                title={t("whatsapp-modal-send")}
              >
                <svg
                  className="wh-icon"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-hidden="true"
                >
                  <path
                    fill="#ffffff"
                    d="M20.52 3.48A11.91 11.91 0 0012 0C5.37 0 .01 5.36.01 12a11.9 11.9 0 001.9 6.27L0 24l5.9-1.94A11.95 11.95 0 0012 24c6.63 0 12-5.36 12-12 0-3.2-1.24-6.2-3.48-8.52zM12 21.6c-1.73 0-3.42-.45-4.92-1.3l-.35-.2-3.5 1.15 1.18-3.4-.22-.36A9.6 9.6 0 012.4 12c0-5.31 4.29-9.6 9.6-9.6S21.6 6.69 21.6 12 17.31 21.6 12 21.6z"
                  />
                  <path
                    fill="#ffffff"
                    d="M17.1 14.1c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.34.22-.63.07-.3-.15-1.14-.42-2.17-1.33-.8-.72-1.34-1.61-1.5-1.9-.16-.3-.02-.46.12-.61.12-.12.27-.32.4-.48.13-.17.17-.28.27-.47.1-.2.03-.37-.02-.52-.05-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.06 2.86 1.21 3.06.15.2 2.09 3.37 5.06 4.73 2.97 1.36 2.97.91 3.51.85.54-.06 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.08-.13-.27-.2-.57-.35z"
                  />
                </svg>
                {sending
                  ? t("whatsapp-modal-sending")
                  : t("whatsapp-modal-send")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
