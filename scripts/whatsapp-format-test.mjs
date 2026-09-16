import roleTerms from "../src/config/whatsappRoles.js";

const i18n = { language: "pt" };
const t = (k) => {
  const m = {
    "whatsapp-greeting": "Olá Diogo —",
    "whatsapp-tail": "Gostaria de conversar sobre uma oportunidade ou projeto.",
    "whatsapp-tail-subject-prefix": "Assunto:",
    "whatsapp-subject-label-prefix": "Assunto:",
    "whatsapp-verb-im": "sou",
    "whatsapp-verb-represents": "represento",
    "whatsapp-and-work": "e trabalho na",
    "whatsapp-and-work-as": "e trabalho como",
  };
  return m[k] || k;
};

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

  const cleanName = normalize(nameVal).replace(/[:]\s*$/, "");
  const cleanCompany = normalize(companyVal);
  const companyBase = cleanCompany
    .replace(/^(da |do |de |at |@)\s*/i, "")
    .trim();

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
    /\b(ista|dor|ora|eiro|ante|ente|ador|or|manager|lead|engineer|analyst|developer|coordenador|gerente|director|especialista)\b/i.test(
      s,
    );

  let isRole =
    roleRegex.test(companyBase) || looksLikeRoleBySuffix(companyBase);
  if (!isRole && /[-–—\/|,]/.test(companyBase)) {
    const parts = companyBase
      .split(/[-–—\/|,]/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      const left = parts[0];
      const right = parts.slice(1).join(" ");
      if (roleRegex.test(left) || looksLikeRoleBySuffix(left)) {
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

  const cleanSubject = String(subjectVal || "")
    .replace(/[()]/g, "")
    .replace(/[\u2013\u2014\-]+/g, ",")
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .replace(/^,|,$/g, "");

  let tailToUse;
  if (cleanSubject) {
    const subjLower = cleanSubject.toLowerCase();
    const prefixLower = String(subjectPrefix || "").toLowerCase();
    const tailLower = String(tail || "").toLowerCase();
    const startRe = new RegExp(
      `^(${escapeRegex(subjectPrefix)}|${escapeRegex(subjectLabel)})\\s*`,
      "i",
    );
    let subjectShort = cleanSubject.replace(startRe, "").trim();
    subjectShort = subjectShort.replace(/\.+$/g, "").trim();
    if (
      subjLower === tailLower ||
      subjLower.includes(tailLower) ||
      subjectShort === ""
    ) {
      tailToUse = tail;
    } else {
      tailToUse = `${subjectShort}.`;
    }
  } else {
    tailToUse = tail;
  }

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
    try {
      s = s.replace(/(\b[\p{L}\p{N}._@]+)(?:\s+\1)+/giu, "$1");
    } catch (e) {
      s = s.replace(/(\b[A-Za-z0-9_@]+)(?:\s+\1)+/gi, "$1");
    }
    s = s
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([,.!?;:])/g, "$1")
      .trim();
    return s;
  };

  const normalizeInput = (s) => (s ? s : "");
  let message = "";
  if (cleanName && companyBase) {
    if (isRole) {
      const m = companyBase.match(roleRegex);
      const roleMatched = m ? m[0].trim() : null;
      let remaining = roleMatched
        ? companyBase
            .replace(new RegExp(roleMatched, "i"), "")
            .replace(/^[,\-–—\s]+/, "")
            .trim()
        : "";
      if (remaining) remaining = remaining.replace(leadingRe, "").trim();
      if (roleMatched && remaining) {
        const isPt = ((i18n && i18n.language) || "")
          .toLowerCase()
          .startsWith("pt");
        const connector = isPt ? "na" : "at";
        message = `${greet} ${verbIm} ${cleanName}, ${roleMatched} ${connector} ${remaining}. ${tailToUse}`;
      }
    }
    if (!message) {
      const workPhrase = isRole ? andWorkAs : andWork;
      message = `${greet} ${verbIm} ${cleanName} ${workPhrase} ${companyBase}. ${tailToUse}`;
    }
  } else if (cleanName) {
    message = `${greet} ${verbIm} ${cleanName}. ${tailToUse}`;
  } else if (companyBase) {
    if (isRole) {
      message = `${greet} ${verbIm} ${companyBase}. ${tailToUse}`;
    } else {
      message = `${greet} ${verbRep} ${companyBase}. ${tailToUse}`;
    }
  } else {
    message = `${greet} ${tailToUse}`;
  }

  return cleanOutput(message);
}

const examples = [
  ["Jose", "Motorista na empresa Bassamar", "Orçamento"],
  ["Jose", "motorista - Bassamar", ""],
  ["Jose", "Bassamar", "Assunto: Orçamento"],
  [null, "motorista", ""],
  [null, "Bassamar SA", ""],
  ["Ana", "Desenvolvedora Fullstack na Empresa X", "Vaga"],
];

for (const ex of examples) {
  console.log("---");
  console.log("input:", ex);
  console.log("output:", formatMessage(ex[0], ex[1], ex[2]));
}
