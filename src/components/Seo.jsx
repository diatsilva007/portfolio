import { useEffect } from "react";

const SITE_URL = "https://www.diogoataide.dev";
const DEFAULT_PATH = "/";

const pageSeo = {
  pt: {
    "/": {
      title: "Engenheiro de Software em Andrelândia-MG | Diogo Ataide",
      description:
        "Engenheiro de software em Andrelândia, MG. Desenvolvimento de sites, sistemas e aplicações web com React, Node.js e foco em resultados.",
    },
    "/about-me": {
      title: "Engenheiro de Software em Andrelândia | Sobre Diogo Ataide",
      description:
        "Conheça Diogo Ataide, engenheiro de software em Andrelândia, Minas Gerais, e sua experiência em desenvolvimento de software.",
    },
    "/services/web-development": {
      title: "Desenvolvimento Web em Andrelândia-MG | Diogo Ataide",
      description:
        "Desenvolvimento de sites em Andrelândia, MG, com aplicações modernas, responsivas e orientadas à experiência do usuário.",
    },
    "/services/full-stack": {
      title: "Desenvolvedor Full Stack em Andrelândia-MG | Diogo Ataide",
      description:
        "Desenvolvimento full stack em Andrelândia, MG, com React, Node.js, integrações de APIs e bancos de dados.",
    },
    "/services/mobile": {
      title: "Desenvolvimento Mobile em Andrelândia-MG | Diogo Ataide",
      description:
        "Desenvolvimento mobile em Andrelândia, MG, com foco em usabilidade, desempenho e manutenção.",
    },
    "/privacy-policy": {
      title: "Política de Privacidade | Diogo Ataide",
      description:
        "Política de privacidade e informações sobre os dados tratados pelo portfólio de Diogo Ataide.",
    },
  },
  en: {
    "/": {
      title: "Software Engineer in Andrelândia, Brazil | Diogo Ataide",
      description:
        "Software engineer in Andrelândia, Minas Gerais, developing websites and web applications with React and Node.js.",
    },
    "/about-me": {
      title: "About Diogo Ataide | Software Engineer",
      description:
        "Learn about Diogo Ataide's background, skills and experience in software engineering and development.",
    },
    "/services/web-development": {
      title: "Web Development | Diogo Ataide",
      description:
        "Development of modern, responsive websites and web applications focused on user experience.",
    },
    "/services/full-stack": {
      title: "Full Stack Development | Diogo Ataide",
      description:
        "Full stack solutions using React, Node.js, API integrations and databases.",
    },
    "/services/mobile": {
      title: "Mobile Development | Diogo Ataide",
      description:
        "Mobile application development focused on usability, performance and maintainability.",
    },
    "/privacy-policy": {
      title: "Privacy Policy | Diogo Ataide",
      description:
        "Privacy policy and information about data handled by Diogo Ataide's portfolio.",
    },
  },
};

export const getPageSeo = (pathname, language) => {
  const locale = language?.startsWith("pt") ? "pt" : "en";
  const normalizedPath = pathname in pageSeo[locale] ? pathname : DEFAULT_PATH;

  return pageSeo[locale][normalizedPath];
};

const updateMeta = (selector, attribute, value) => {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
};

const Seo = ({ pathname, language }) => {
  useEffect(() => {
    const metadata = getPageSeo(pathname, language);
    const canonicalPath = pathname in pageSeo.pt ? pathname : DEFAULT_PATH;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = metadata.title;
    updateMeta('meta[name="description"]', "content", metadata.description);
    updateMeta('link[rel="canonical"]', "href", canonicalUrl);
    updateMeta('meta[property="og:url"]', "content", canonicalUrl);
    updateMeta('meta[property="og:title"]', "content", metadata.title);
    updateMeta('meta[property="og:description"]', "content", metadata.description);
    updateMeta('meta[name="twitter:url"]', "content", canonicalUrl);
    updateMeta('meta[name="twitter:title"]', "content", metadata.title);
    updateMeta('meta[name="twitter:description"]', "content", metadata.description);
  }, [pathname, language]);

  return null;
};

export default Seo;
