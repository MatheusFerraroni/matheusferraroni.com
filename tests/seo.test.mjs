import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { siteContent } from "../content/site-content.mjs";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteOrigin = "https://matheusferraroni.com";
const expectedAlternates = new Map([
  ["pt-BR", `${siteOrigin}/`],
  ["en", `${siteOrigin}/en/`],
  ["x-default", `${siteOrigin}/`],
]);
const expectedSameAs = [
  "https://www.linkedin.com/in/matheusferraroni/",
  "http://lattes.cnpq.br/7066133969704063",
  "https://scholar.google.com/citations?hl=pt-BR&user=ZCrxyHUAAAAJ",
  "https://github.com/MatheusFerraroni",
  "https://dblp.org/pid/165/3906.html",
  "https://bv.fapesp.br/pt/pesquisador/702639/matheus-ferraroni-sanches/",
];
const pages = [
  {
    locale: "pt-BR",
    path: "index.html",
    canonical: `${siteOrigin}/`,
    title: "Matheus Ferraroni Sanches | Tecnologia, P&D e IA",
    description:
      "Matheus Ferraroni Sanches é professor na Unimar e doutor em Ciência da Computação pela Unicamp, com experiência em liderança de tecnologia, P&D e IA.",
    ogLocale: "pt_BR",
    socialCard: `${siteOrigin}/assets/image/social-card-pt-br.png`,
    toolsLabel: "Ferramentas",
  },
  {
    locale: "en",
    path: "en/index.html",
    canonical: `${siteOrigin}/en/`,
    title: "Matheus Ferraroni Sanches | Technology, R&D and AI",
    description:
      "Matheus Ferraroni Sanches is a professor at Unimar and holds a PhD in Computer Science from Unicamp, with experience in technology, R&D and AI leadership.",
    ogLocale: "en_US",
    socialCard: `${siteOrigin}/assets/image/social-card-en.png`,
    toolsLabel: "Tools",
  },
];
const analyticsConsentElementIds = [
  "analytics-consent-banner",
  "analytics-consent-title",
  "analytics-consent-description",
  "analytics-consent-accept",
  "analytics-consent-reject",
  "analytics-consent-privacy",
  "privacy-footer-button",
  "privacy-modal",
  "privacy-modal-title",
  "close-privacy-modal",
  "privacy-status",
  "privacy-allow",
  "privacy-deny",
  "privacy-contact-button",
];
const analyticsConsentButtonIds = [
  "analytics-consent-accept",
  "analytics-consent-reject",
  "analytics-consent-privacy",
  "privacy-footer-button",
  "close-privacy-modal",
  "privacy-allow",
  "privacy-deny",
  "privacy-contact-button",
];
const analyticsEvents = [
  "outbound_link_click",
  "document_download",
  "contact_open",
  "tools_open",
  "language_change",
  "flow_field_change",
];
const academicWorks = [
  {
    educationId: "phd-computer-science",
    title: {
      "pt-BR": "Métodos e Recursos de Dados para Modelos de Linguagem em Português Brasileiro: da Coleta e Adaptação à Privacidade em Aprendizado Federado",
      en: "Methods and Data Resources for Brazilian Portuguese Language Models: From Data Collection and Adaptation to Privacy in Federated Learning",
    },
    advisor: "Leandro Aparecido Villas",
    committee: [
      "Leandro Aparecido Villas",
      "Flávia Coimbra Delicato",
      "Elvis Fusco",
      "Washington Luiz Miranda da Cunha",
      "Helena de Almeida Maia",
    ],
    defenseDate: { "pt-BR": "26 de outubro de 2026", en: "October 26, 2026" },
    documents: [
      {
        id: "doctoral-thesis",
        kind: "doctoral-thesis",
        path: "documents/doctoral-thesis.pdf",
        downloadName: "matheus-ferraroni-sanches-tese-doutorado.pdf",
        label: { "pt-BR": "Baixar tese em português", en: "Download thesis in Portuguese" },
      },
      {
        id: "doctoral-thesis-en",
        kind: "doctoral-thesis",
        path: "documents/doctoral-thesis-en.pdf",
        downloadName: "matheus-ferraroni-sanches-doctoral-thesis-en.pdf",
        label: { "pt-BR": "Baixar tese em inglês", en: "Download thesis in English" },
      },
      {
        id: "doctoral-presentation",
        kind: "presentation",
        path: "documents/doctoral-presentation.pdf",
        downloadName: "matheus-ferraroni-sanches-apresentacao-doutorado.pdf",
        label: { "pt-BR": "Baixar apresentação em português", en: "Download presentation in Portuguese" },
      },
      {
        id: "doctoral-presentation-en",
        kind: "presentation",
        path: "documents/doctoral-presentation-en.pdf",
        downloadName: "matheus-ferraroni-sanches-doctoral-presentation-en.pdf",
        label: { "pt-BR": "Baixar apresentação em inglês", en: "Download presentation in English" },
      },
    ],
    records: [],
  },
  {
    educationId: "msc-computer-science",
    title: "Alocação de RoadSide Units Ciente de Obstáculos e Diferentes Modelos de Propagação de Sinal",
    advisor: "Leandro Aparecido Villas",
    committee: ["Lucas Francisco Wanner", "Roberto Sadao Yokoyama"],
    defenseDate: { "pt-BR": "27 de abril de 2020", en: "April 27, 2020" },
    documents: [
      {
        id: "masters-dissertation",
        kind: "dissertation",
        path: "documents/dissertation.pdf",
        downloadName: "matheus-ferraroni-sanches-dissertacao-mestrado.pdf",
      },
      {
        id: "masters-presentation",
        kind: "presentation",
        path: "documents/slides_masters.pdf",
        downloadName: "matheus-ferraroni-sanches-apresentacao-mestrado.pdf",
      },
    ],
    records: [
      {
        id: "masters-doi",
        url: "https://doi.org/10.47749/T/UNICAMP.2020.1129126",
      },
      {
        id: "masters-unicamp-record",
        url: "https://repositorio.unicamp.br/acervo/detalhe/1129126",
      },
    ],
  },
  {
    educationId: "bsc-computer-science",
    title: "Processamento e Entendimento de Linguagem Natural no Gerenciamento de Emergências para Obtenção de Consciência Situacional",
    advisor: "Leonardo Castro Botega",
    committee: ["Fabio Piola Navarro", "Guilherme Rodrigues Bilar"],
    defenseDate: { "pt-BR": "27 de novembro de 2017", en: "November 27, 2017" },
    documents: [
      {
        id: "undergraduate-monograph",
        kind: "undergraduate-thesis",
        path: "documents/monograph.pdf",
        downloadName: "matheus-ferraroni-sanches-monografia-graduacao.pdf",
      },
    ],
    records: [
      {
        id: "undergraduate-univem-record",
        url: "https://aberto.univem.edu.br/handle/11077/1662",
      },
    ],
  },
];

function readRepositoryFile(relativePath) {
  return readFileSync(resolve(repositoryRoot, relativePath), "utf8");
}

function attributesFromTag(tag) {
  return new Map(
    [...tag.matchAll(/([:\w-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]])
  );
}

function tagsWithAttributes(html, tagName) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, "g"))].map((match) => ({
    source: match[0],
    attributes: attributesFromTag(match[0]),
  }));
}

function findTag(html, tagName, attributeName, attributeValue) {
  return tagsWithAttributes(html, tagName).find(
    (tag) => tag.attributes.get(attributeName) === attributeValue
  );
}

function findTagById(html, id) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(
    new RegExp(`<([a-z][\\w:-]*)\\b[^>]*\\sid="${escapedId}"[^>]*>`, "i")
  );

  if (!match) {
    return undefined;
  }

  return {
    name: match[1].toLowerCase(),
    source: match[0],
    attributes: attributesFromTag(match[0]),
  };
}

function textFromElementById(html, id) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(
    new RegExp(
      `<([a-z][\\w:-]*)\\b[^>]*\\sid="${escapedId}"[^>]*>([\\s\\S]*?)<\\/\\1>`,
      "i"
    )
  );

  assert.ok(match, `Element #${id} must have text content`);
  return match[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function extractJsonLd(html) {
  const match = html.match(
    /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/
  );
  assert.ok(match, "JSON-LD script must be present");
  return JSON.parse(match[1]);
}

function extractIds(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
}

function collectLocalizedStringPairs(value, pairs = []) {
  if (!value || typeof value !== "object") {
    return pairs;
  }

  if (typeof value["pt-BR"] === "string" && typeof value.en === "string") {
    pairs.push(value);
    return pairs;
  }

  for (const child of Object.values(value)) {
    collectLocalizedStringPairs(child, pairs);
  }

  return pairs;
}

function pngDimensions(relativePath) {
  const png = readFileSync(resolve(repositoryRoot, relativePath));
  assert.equal(png.toString("ascii", 1, 4), "PNG", `${relativePath} must be a PNG`);
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

for (const page of pages) {
  test(`${page.locale} page exposes complete localized SEO metadata`, () => {
    const html = readRepositoryFile(page.path);
    const htmlTag = tagsWithAttributes(html, "html")[0];
    const canonical = findTag(html, "link", "rel", "canonical");
    const description = findTag(html, "meta", "name", "description");
    const ogTitle = findTag(html, "meta", "property", "og:title");
    const ogDescription = findTag(html, "meta", "property", "og:description");
    const ogUrl = findTag(html, "meta", "property", "og:url");
    const ogLocale = findTag(html, "meta", "property", "og:locale");
    const ogAlternateLocale = findTag(html, "meta", "property", "og:locale:alternate");
    const ogImage = findTag(html, "meta", "property", "og:image");
    const ogImageWidth = findTag(html, "meta", "property", "og:image:width");
    const ogImageHeight = findTag(html, "meta", "property", "og:image:height");
    const ogImageAlt = findTag(html, "meta", "property", "og:image:alt");
    const twitterCard = findTag(html, "meta", "name", "twitter:card");
    const twitterTitle = findTag(html, "meta", "name", "twitter:title");
    const twitterDescription = findTag(html, "meta", "name", "twitter:description");
    const twitterImage = findTag(html, "meta", "name", "twitter:image");
    const themeColor = findTag(html, "meta", "name", "theme-color");
    const linkedinLink = findTag(html, "a", "id", "linkedin-link");
    const toolsButton = findTag(html, "button", "id", "tools-button");
    const toolsModal = findTag(html, "div", "id", "tools-modal");

    assert.match(
      html,
      /<!-- (?:This file is generated|Generated) by scripts\/build-site\.mjs\. Do not edit (?:this file )?directly\. -->/
    );
    assert.equal(htmlTag.attributes.get("lang"), page.locale);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const escapedTitle = page.title.replaceAll("&", "&amp;");
    const escapedDescription = page.description.replaceAll("&", "&amp;");
    assert.equal(html.match(/<title>([^<]+)<\/title>/)?.[1], escapedTitle);
    assert.equal(description?.attributes.get("content"), escapedDescription);
    assert.equal(canonical?.attributes.get("href"), page.canonical);
    assert.equal(ogTitle?.attributes.get("content"), escapedTitle);
    assert.equal(ogDescription?.attributes.get("content"), escapedDescription);
    assert.equal(ogUrl?.attributes.get("content"), page.canonical);
    assert.equal(ogLocale?.attributes.get("content"), page.ogLocale);
    assert.equal(
      ogAlternateLocale?.attributes.get("content"),
      page.locale === "pt-BR" ? "en_US" : "pt_BR"
    );
    assert.equal(ogImage?.attributes.get("content"), page.socialCard);
    assert.equal(ogImageWidth?.attributes.get("content"), "1200");
    assert.equal(ogImageHeight?.attributes.get("content"), "630");
    assert.ok(ogImageAlt?.attributes.get("content"));
    assert.equal(twitterCard?.attributes.get("content"), "summary_large_image");
    assert.equal(twitterTitle?.attributes.get("content"), escapedTitle);
    assert.equal(twitterDescription?.attributes.get("content"), escapedDescription);
    assert.equal(twitterImage?.attributes.get("content"), page.socialCard);
    assert.equal(themeColor?.attributes.get("content"), "#020617");
    assert.equal(linkedinLink?.attributes.get("href"), "https://www.linkedin.com/in/matheusferraroni/");
    assert.equal(linkedinLink?.attributes.get("target"), "_blank");
    assert.equal(linkedinLink?.attributes.get("rel"), "noopener noreferrer");
    assert.equal(linkedinLink?.attributes.get("data-analytics-id"), "linkedin");
    assert.equal(linkedinLink?.attributes.get("data-analytics-group"), "professional-profile");
    assert.ok(!linkedinLink?.attributes.has("aria-disabled"));
    assert.ok(!linkedinLink?.attributes.has("data-disabled-message"));
    assert.equal(
      html.match(/<button\b[^>]*id="tools-button"[^>]*>([^<]+)<\/button>/)?.[1],
      page.toolsLabel
    );
    assert.equal(toolsButton?.attributes.get("aria-haspopup"), "dialog");
    assert.equal(toolsButton?.attributes.get("aria-controls"), "tools-modal");
    assert.equal(toolsModal?.attributes.get("role"), "dialog");
    assert.equal(toolsModal?.attributes.get("aria-modal"), "true");
    assert.match(html, /<script\b[^>]*src="(?:\.\.\/|\.\/)assets\/js\/site\.js"/);

    const alternateTags = tagsWithAttributes(html, "link").filter(
      (tag) => tag.attributes.get("rel") === "alternate" && tag.attributes.has("hreflang")
    );
    assert.equal(alternateTags.length, expectedAlternates.size);
    for (const [hreflang, href] of expectedAlternates) {
      const alternate = alternateTags.find(
        (tag) => tag.attributes.get("hreflang") === hreflang
      );
      assert.equal(alternate?.attributes.get("href"), href);
    }

    const jsonLd = extractJsonLd(html);
    const graph = jsonLd["@graph"];
    assert.ok(Array.isArray(graph));
    assert.ok(graph.some((entry) => entry["@type"] === "WebSite"));
    const profilePage = graph.find((entry) => entry["@type"] === "ProfilePage");
    const person = graph.find((entry) => entry["@type"] === "Person");
    assert.equal(profilePage?.url, page.canonical);
    assert.equal(profilePage?.inLanguage, page.locale);
    assert.equal(profilePage?.mainEntity?.["@id"], `${siteOrigin}/#person`);
    assert.equal(person?.["@id"], `${siteOrigin}/#person`);
    assert.deepEqual(person?.jobTitle, ["Professor"]);
    assert.deepEqual(person?.worksFor, [
      { "@type": "CollegeOrUniversity", name: "Universidade de Marília (UNIMAR)" },
    ]);
    assert.deepEqual(person?.sameAs, expectedSameAs);
    assert.ok(!person?.image, "Person must not claim a profile image that is not present");
  });

  test(`${page.locale} page only references existing local assets`, () => {
    const absolutePagePath = resolve(repositoryRoot, page.path);
    const html = readFileSync(absolutePagePath, "utf8");
    const assetReferences = [...html.matchAll(/(?:href|src)="((?:\.\.\/|\.\/)assets\/[^"?#]+)"/g)].map(
      (match) => match[1]
    );

    assert.ok(assetReferences.length > 0);
    for (const assetReference of assetReferences) {
      const assetPath = resolve(dirname(absolutePagePath), assetReference);
      assert.ok(existsSync(assetPath), `${page.path} references missing ${assetReference}`);
    }
  });
}

test("English page does not retain Portuguese interface placeholders", () => {
  const html = readRepositoryFile("en/index.html");
  const forbiddenLabels = [
    "Histórico Profissional",
    "Histórico Acadêmico",
    "Habilidades",
    "Publicações selecionadas",
    "Projetos",
    "Prêmios e reconhecimentos",
    "Acesso Rápido",
    "Contato",
    "Fechar",
    "Repositório",
    "atual",
  ];

  for (const label of forbiddenLabels) {
    assert.ok(!html.includes(label), `English output still contains: ${label}`);
  }

  const translatedPairs = collectLocalizedStringPairs(siteContent).filter(
    (localizedText) => localizedText["pt-BR"] !== localizedText.en
  );

  assert.ok(translatedPairs.length > 0);
  for (const localizedText of translatedPairs) {
    assert.ok(
      !html.includes(localizedText["pt-BR"]),
      `English output still contains localized PT-BR text: ${localizedText["pt-BR"]}`
    );
  }
});

test("tools modal exposes the intended external tools without a direct quick link", () => {
  const expectedTools = [
    ["tool-visual-algorithms", "https://matheusferraroni.github.io/visual_algo/"],
    ["tool-field-map", "https://www.mapadasparcelas.com.br/"],
  ];

  assert.ok(
    !siteContent.quickLinks.some((link) => link.linkKey === "visualAlgorithms"),
    "Visual Algorithms must not remain a direct quick link"
  );

  for (const page of pages) {
    const html = readRepositoryFile(page.path);
    for (const [id, href] of expectedTools) {
      const tool = findTag(html, "a", "id", id);
      assert.equal(tool?.attributes.get("href"), href);
      assert.equal(tool?.attributes.get("target"), "_blank");
      assert.equal(tool?.attributes.get("rel"), "noopener noreferrer");
    }
  }
});

test("localized pages preserve the same unique public IDs", () => {
  const portugueseIds = extractIds(readRepositoryFile("index.html"));
  const englishIds = extractIds(readRepositoryFile("en/index.html"));

  assert.equal(new Set(portugueseIds).size, portugueseIds.length, "PT-BR IDs must be unique");
  assert.equal(new Set(englishIds).size, englishIds.length, "EN IDs must be unique");
  assert.deepEqual([...portugueseIds].sort(), [...englishIds].sort());
});

test("completed education cards expose academic metadata, downloads, and records", () => {
  for (const expectedWork of academicWorks) {
    const education = siteContent.education.find(
      (entry) => entry.id === expectedWork.educationId
    );

    assert.ok(education?.academicWork, `${expectedWork.educationId} needs academic work data`);
    assert.deepEqual(education.academicWork.title, expectedWork.title);
    assert.equal(education.advisor, expectedWork.advisor);
    assert.deepEqual(education.academicWork.committee, expectedWork.committee);
    assert.ok(!Object.hasOwn(education, "workTitle"), "Legacy workTitle must not remain");
  }

  for (const page of pages) {
    const html = readRepositoryFile(page.path);
    const assetBase = page.locale === "pt-BR" ? "./assets" : "../assets";
    const localizedLabels = page.locale === "pt-BR"
      ? ["Trabalho acadêmico", "Defesa", "Orientador", "Banca examinadora"]
      : ["Academic work", "Defense", "Advisor", "Examination committee"];

    for (const expectedWork of academicWorks) {
      const labelledBy = `academic-work-${expectedWork.educationId}-title`;
      const escapedLabelledBy = labelledBy.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const section = html.match(
        new RegExp(`<section\\b[^>]*aria-labelledby="[^"]*${escapedLabelledBy}[^"]*"[^>]*>[\\s\\S]*?<\\/section>`)
      )?.[0];

      assert.ok(section, `${page.path} needs the ${expectedWork.educationId} work section`);
      const isOriginalTitle = typeof expectedWork.title === "string";
      const title = isOriginalTitle ? expectedWork.title : expectedWork.title[page.locale];
      assert.ok(section.includes(title));
      if (isOriginalTitle && page.locale === "en") {
        assert.ok(section.includes('lang="pt-BR"'), "Original titles must retain their language");
      }
      assert.ok(section.includes(expectedWork.defenseDate[page.locale]));
      assert.ok(section.includes(expectedWork.advisor));
      for (const committeeMember of expectedWork.committee) {
        assert.ok(section.includes(committeeMember));
      }
      for (const label of localizedLabels) {
        assert.ok(section.includes(label), `${page.path} needs localized ${label}`);
      }

      if (expectedWork.grade) {
        assert.ok(section.includes(page.locale === "pt-BR" ? "Nota:" : "Grade:"));
        assert.ok(section.includes(expectedWork.grade[page.locale]));
      } else {
        assert.ok(!section.includes(page.locale === "pt-BR" ? "Nota:" : "Grade:"));
      }

      for (const document of expectedWork.documents) {
        const link = findTagById(section, `academic-document-${document.id}`);
        assert.equal(link?.name, "a");
        assert.equal(link?.attributes.get("href"), `${assetBase}/${document.path}`);
        assert.equal(link?.attributes.get("download"), document.downloadName);
        assert.equal(link?.attributes.get("data-document-id"), document.id);
        assert.equal(link?.attributes.get("data-document-kind"), document.kind);
        if (document.label) {
          assert.equal(textFromElementById(section, `academic-document-${document.id}`), document.label[page.locale]);
        }
        assert.ok(!link?.attributes.has("data-analytics-id"));
        assert.ok(existsSync(resolve(repositoryRoot, "assets", document.path)));
      }

      for (const record of expectedWork.records) {
        const link = findTagById(html, `academic-record-${record.id}`);
        assert.equal(link?.name, "a");
        assert.equal(link?.attributes.get("href"), record.url);
        assert.equal(link?.attributes.get("target"), "_blank");
        assert.equal(link?.attributes.get("rel"), "noopener noreferrer");
        assert.equal(link?.attributes.get("data-analytics-id"), record.id);
        assert.equal(link?.attributes.get("data-analytics-group"), "academic-record");
      }
    }
  }
});

test("professional history and awards expose the confirmed corrections and results", () => {
  const clickideia = siteContent.experience.previous.find(
    (entry) => entry.id === "clickideia-software-developer"
  );
  const sumup = siteContent.experience.previous.find(
    (entry) => entry.id === "sumup-senior-software-engineer"
  );
  const cit = siteContent.experience.previous.find(
    (entry) => entry.id === "cit-data-scientist"
  );
  const cygni = siteContent.experience.featured.find((entry) => entry.id === "cygni-cto");
  const cygniTechLead = siteContent.experience.previous.find((entry) => entry.id === "cygni-tech-lead");
  const orion = siteContent.experience.featured.find((entry) => entry.id === "orion-cto");
  const initialOrion = siteContent.experience.featured.find((entry) => entry.id === "orion-cto-initial");
  const programmingAward = siteContent.awards.other.find(
    (entry) => entry.id === "regional-programming-third-place"
  );

  assert.equal(
    clickideia?.role["pt-BR"],
    "Desenvolvedor de Software — Bolsista FAPESP (Treinamento Técnico)"
  );
  assert.equal(clickideia?.role.en, "Software Developer — FAPESP Technical Training Fellow");
  assert.match(sumup?.description["pt-BR"], /milhões de dólares/);
  assert.match(cit?.description["pt-BR"], /15 pontos percentuais a métrica agregada/);
  assert.match(cit?.description.en, /aggregate evaluation metric by 15 percentage points/);
  assert.doesNotMatch(cit.description["pt-BR"], /acurácia|15%/);
  assert.doesNotMatch(cit.description.en, /accuracy|15%/);
  assert.doesNotMatch(cygni?.description["pt-BR"], /10%|duplicou/);
  assert.doesNotMatch(cygni?.description.en, /10%|doubled/);
  assert.match(cygniTechLead?.description["pt-BR"], /10%/);
  assert.match(cygniTechLead?.description["pt-BR"], /duplicou a velocidade de processamento/);
  assert.match(cygniTechLead?.description.en, /10% and doubled processing speed/);
  assert.equal(cygniTechLead?.period["pt-BR"], "Dez/2019 – Ago/2020");
  assert.equal(orion?.period["pt-BR"], "Jul/2025 – Dez/2026");
  assert.equal(orion?.period.en, "Jul 2025–Dec 2026");
  assert.equal(initialOrion?.period["pt-BR"], "Abr/2025 – Jun/2025");
  assert.equal(initialOrion?.period.en, "Apr 2025–Jun 2025");
  const orionHighlights = orion.highlights.map((highlight) => highlight["pt-BR"]).join(" ");
  assert.match(orionHighlights, /CINTEC/);
  assert.match(orionHighlights, /cinco profissionais/);
  assert.match(orionHighlights, /Coordenou a pesquisa em biológicos integrada aos projetos do CINTEC/);
  assert.match(orionHighlights, /MCP/);
  assert.match(orionHighlights, /SAP com cerca de 20 líderes/);
  assert.match(orionHighlights, /CAP\/FAE/);
  assert.match(programmingAward?.description["pt-BR"], /Terceiro colocado/);
  assert.match(programmingAward?.description.en, /Third place/);
  assert.ok(!siteContent.awards.other.some((entry) => entry.id.includes("fourth-place")));

  for (const page of pages) {
    const html = readRepositoryFile(page.path);
    assert.ok(!html.includes("undefined:"), `${page.path} must not render an undefined award label`);
    assert.ok(html.includes(page.locale === "pt-BR" ? "Trabalho:" : "Work:"));
    assert.ok(html.includes(clickideia.role[page.locale]));
    assert.ok(html.includes(programmingAward.description[page.locale]));
    const citRendered = textFromElementById(html, "experience-cit-data-scientist");
    assert.match(citRendered, page.locale === "pt-BR" ? /15 pontos percentuais/ : /15 percentage points/);
    const techLeadRendered = textFromElementById(html, "experience-cygni-tech-lead");
    assert.match(techLeadRendered, /10%/);
    assert.match(techLeadRendered, page.locale === "pt-BR" ? /duplicou/ : /doubled/);
    const unimarRendered = textFromElementById(html, "experience-unimar-professor");
    const orionRendered = textFromElementById(html, "experience-orion-cto");
    const initialOrionRendered = textFromElementById(html, "experience-orion-cto-initial");
    assert.ok(unimarRendered.includes(page.locale === "pt-BR" ? "Jan/2025, atual" : "Jan 2025–present"));
    assert.ok(orionRendered.includes(orion.period[page.locale]));
    assert.ok(initialOrionRendered.includes(initialOrion.period[page.locale]));
    assert.ok(
      html.indexOf('id="experience-unimar-professor"') < html.indexOf('id="experience-orion-cto"')
    );
    for (const highlight of orion.highlights) {
      assert.ok(html.includes(highlight[page.locale]
        .replaceAll("&", "&amp;").replaceAll("'", "&#39;")));
    }
  }
});

test("recent projects expose problem, contribution, technologies, status, and repository", () => {
  const expectedProjectIds = [
    "queroquero",
    "wackywacky",
    "wackywacky-analysis",
    "semantic-replace-with-federated-learning",
    "visual-algo",
  ];

  assert.deepEqual(
    siteContent.projects.slice(0, expectedProjectIds.length).map((project) => project.id),
    expectedProjectIds
  );

  for (const projectId of expectedProjectIds) {
    const project = siteContent.projects.find((entry) => entry.id === projectId);
    assert.ok(project?.problem, `${projectId} needs a problem statement`);
    assert.ok(project?.contribution, `${projectId} needs a contribution statement`);
    assert.ok(project?.technologies, `${projectId} needs technologies`);
    assert.ok(project?.status, `${projectId} needs a current status`);
    assert.ok(
      project?.links?.some((link) => link.kind === "repository"),
      `${projectId} needs a repository link`
    );
  }

  for (const page of pages) {
    const html = readRepositoryFile(page.path);
    const labels = page.locale === "pt-BR"
      ? ["Problema:", "Contribuição:", "Tecnologias:", "Estado atual:"]
      : ["Problem:", "Contribution:", "Technologies:", "Current status:"];
    for (const projectId of expectedProjectIds) {
      assert.ok(html.includes(`id="project-${projectId}"`));
    }
    for (const label of labels) {
      assert.ok(html.includes(label), `${page.path} needs localized project label ${label}`);
    }
  }
});

test("doctoral research, teaching, languages, and selected publications are current", () => {
  const phd = siteContent.education.find((entry) => entry.id === "phd-computer-science");
  const fbmCourse = siteContent.experience.previous.find(
    (entry) => entry.id === "fbm-python-finance-instructor"
  );
  const languages = siteContent.skillGroups
    .flatMap((group) => group.items)
    .find((item) => item.id === "languages");
  const publications = siteContent.publications.flatMap((group) => group.items);
  const efis = publications.find((publication) => publication.id === "efis");
  const preprint = publications.find(
    (publication) => publication.id === "curricular-transfer-learning"
  );
  const sbpo = publications.find(
    (publication) => publication.id === "maximum-coverage-medical-emergency"
  );

  assert.deepEqual(phd?.period, { "pt-BR": "2020 a 2026", en: "2020–2026" });
  assert.match(fbmCourse?.role["pt-BR"], /Python e IA para Finanças \(18 horas\)/);
  assert.equal(fbmCourse?.period["pt-BR"], "Out/2024");
  assert.equal(fbmCourse?.period.en, "Oct 2024");
  assert.equal(languages?.value["pt-BR"], "Português nativo · Inglês fluente");
  assert.equal(languages?.value.en, "Native Portuguese · Fluent English");
  assert.equal(efis?.link?.url, "https://doi.org/10.1109/DCOSS52077.2021.00032");
  assert.ok(efis?.description);
  assert.equal(preprint?.venue.en, "arXiv preprint");
  assert.equal(sbpo?.link?.url, "https://doi.org/10.59254/sbpo-2019-106784");

  for (const page of pages) {
    const html = readRepositoryFile(page.path);
    assert.ok(textFromElementById(html, "education-phd-computer-science")
      .includes(phd.period[page.locale]));
    assert.match(html, page.locale === "pt-BR"
      ? /mestre e doutor em Ciência da Computação pela Unicamp/
      : /holds a PhD and a master’s degree in Computer Science from Unicamp/);
    assert.ok(html.includes(fbmCourse.role[page.locale]));
    assert.ok(textFromElementById(html, "experience-fbm-python-finance-instructor")
      .includes(fbmCourse.period[page.locale]));
    assert.ok(html.includes(languages.value[page.locale]));
    assert.ok(html.includes(efis.link.label));
    assert.ok(html.includes(sbpo.title));
  }
});

test("sitemap and robots expose only the intended public routes", () => {
  const sitemap = readRepositoryFile("sitemap.xml");
  const robots = readRepositoryFile("robots.txt");
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  assert.deepEqual(locations, [
    `${siteOrigin}/`,
    `${siteOrigin}/en/`,
    `${siteOrigin}/apps/MaGaChess`,
    `${siteOrigin}/apps/MaGaChess/privacidade`,
    `${siteOrigin}/apps/Final36`,
    `${siteOrigin}/apps/Final36/privacidade`,
  ]);
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${siteOrigin}/sitemap\\.xml$`, "m"));
});

test("MaGa Chess pages expose the shared contact dialog and public privacy information", () => {
  const appPath = "/apps/MaGaChess";
  const privacyPath = `${appPath}/privacidade`;
  const app = readRepositoryFile(`${appPath.slice(1)}.html`);
  const privacy = readRepositoryFile(`${privacyPath.slice(1)}.html`);
  const homeContact = findTagById(readRepositoryFile("index.html"), "contact-button");

  for (const [path, html] of [[appPath, app], [privacyPath, privacy]]) {
    const canonical = findTag(html, "link", "rel", "canonical");
    const contact = findTagById(html, "contact-button");
    const dialog = findTagById(html, "contact-modal");
    const emailLink = findTagById(html, "contact-email-link");

    assert.equal(canonical?.attributes.get("href"), `${siteOrigin}${path}`);
    assert.ok(contact && dialog && emailLink);
    assert.deepEqual(contact.attributes, homeContact.attributes);
    assert.equal(dialog.attributes.get("role"), "dialog");
    assert.equal(emailLink.attributes.get("href"), "mailto:matheussanches531@gmail.com");
    assert.ok(!findTagById(html, "analytics-consent-banner"));
  }

  assert.match(app, /<h1[^>]*>MaGa Chess<\/h1>/);
  assert.match(app, /<p>Xadrez para iPhone e iPad, além de celulares e tablets Android\./);
  assert.match(
    findTag(app, "meta", "name", "description")?.attributes.get("content"),
    /iPhone, iPad, celulares e tablets Android/,
  );
  assert.ok(app.includes(`href="${siteOrigin}${privacyPath}"`));
  assert.match(privacy, /<h1[^>]*>Política de privacidade do MaGa Chess<\/h1>/);
  assert.match(privacy, /Esta política se aplica ao MaGa Chess para iPhone, iPad e Android/);
  assert.match(privacy, /conexão autenticada e criptografada/);
  assert.match(privacy, /<strong>Opções de privacidade dos anúncios<\/strong>/);
  assert.match(privacy, /<strong>Abrir revisão<\/strong> e <strong>Ver anúncio e revisar<\/strong>/);
  assert.match(privacy, /StoreKit ou do Google Play Billing/);
  assert.match(privacy, /verifica a assinatura do comprovante fornecido pela Google Play/);
  assert.equal(
    readRepositoryFile("app-ads.txt"),
    "google.com, pub-8780410675865678, DIRECT, f08c47fec0942fa0\n",
  );
});

test("social cards have the required dimensions", () => {
  assert.deepEqual(pngDimensions("assets/image/social-card-pt-br.png"), {
    width: 1200,
    height: 630,
  });
  assert.deepEqual(pngDimensions("assets/image/social-card-en.png"), {
    width: 1200,
    height: 630,
  });
});

test("web manifest is valid and keeps icon paths relative to itself", () => {
  const manifest = JSON.parse(readRepositoryFile("assets/favicon_io/site.webmanifest"));
  const manifestDirectory = resolve(repositoryRoot, "assets/favicon_io");

  assert.equal(manifest.name, "Matheus Ferraroni Sanches");
  assert.equal(manifest.short_name, "Matheus Ferraroni");
  assert.equal(manifest.start_url, "../../");
  assert.equal(manifest.scope, "../../");
  assert.equal(manifest.theme_color, "#020617");
  assert.equal(manifest.background_color, "#020617");
  assert.deepEqual(
    manifest.icons.map((icon) => icon.src),
    ["web-app-manifest-192x192.png", "web-app-manifest-512x512.png"]
  );

  for (const icon of manifest.icons) {
    assert.ok(existsSync(resolve(manifestDirectory, icon.src)), `Missing manifest icon: ${icon.src}`);
  }
});

for (const page of pages) {
  test(`${page.locale} exposes the localized analytics consent interface`, () => {
    const html = readRepositoryFile(page.path);

    for (const id of analyticsConsentElementIds) {
      const occurrences = html.match(new RegExp(`\\sid="${id}"`, "g")) || [];
      assert.equal(occurrences.length, 1, `${page.path} must expose #${id} exactly once`);
      assert.ok(findTagById(html, id), `${page.path} must expose #${id}`);
    }

    for (const id of analyticsConsentButtonIds) {
      const button = findTagById(html, id);
      assert.equal(button?.name, "button", `#${id} must be a button`);
      assert.equal(button?.attributes.get("type"), "button", `#${id} must not submit forms`);
      assert.ok(textFromElementById(html, id), `#${id} must have a localized label`);
    }

    for (const id of ["analytics-consent-privacy", "privacy-footer-button"]) {
      const trigger = findTagById(html, id);
      assert.equal(trigger?.attributes.get("aria-haspopup"), "dialog");
      assert.equal(trigger?.attributes.get("aria-controls"), "privacy-modal");
    }

    const consentBanner = findTagById(html, "analytics-consent-banner");
    assert.equal(consentBanner?.attributes.get("aria-labelledby"), "analytics-consent-title");
    assert.equal(
      consentBanner?.attributes.get("aria-describedby"),
      "analytics-consent-description"
    );

    const privacyModal = findTagById(html, "privacy-modal");
    assert.equal(privacyModal?.attributes.get("role"), "dialog");
    assert.equal(privacyModal?.attributes.get("aria-modal"), "true");
    assert.equal(privacyModal?.attributes.get("aria-hidden"), "true");
    assert.equal(privacyModal?.attributes.get("aria-labelledby"), "privacy-modal-title");
    assert.match(privacyModal?.source || "", /\binert(?:[\s=>]|$)/);

    const contactTrigger = findTagById(html, "privacy-contact-button");
    assert.equal(contactTrigger?.attributes.get("aria-haspopup"), "dialog");
    assert.equal(contactTrigger?.attributes.get("aria-controls"), "contact-modal");

    assert.ok(textFromElementById(html, "analytics-consent-banner"));
    assert.ok(textFromElementById(html, "privacy-modal-title"));
    assert.ok(textFromElementById(html, "privacy-status"));
    assert.match(
      html,
      /<footer\b[\s\S]*\sid="privacy-footer-button"[\s\S]*<\/footer>/,
      "Privacy settings must remain reachable from the footer"
    );

    const sourcedScripts = tagsWithAttributes(html, "script").filter((tag) =>
      tag.attributes.has("src")
    );
    const siteScripts = sourcedScripts.filter((tag) =>
      /(?:^|\/)assets\/js\/site\.js$/.test(tag.attributes.get("src"))
    );

    assert.equal(siteScripts.length, 1, `${page.path} must load the local site.js once`);
    assert.ok(
      sourcedScripts.every((tag) => /^(?:\.\.\/|\.\/)/.test(tag.attributes.get("src"))),
      `${page.path} must only load local scripts`
    );
    assert.doesNotMatch(html, /googletagmanager\.com|google-analytics\.com/i);
  });
}

test("analytics consent copy and controls are localized in PT-BR and English", () => {
  const portugueseHtml = readRepositoryFile("index.html");
  const englishHtml = readRepositoryFile("en/index.html");
  const expectedBannerCopy = {
    "pt-BR": {
      title: "Ajude a melhorar este site",
      description:
        "Com sua permissão, uso o Google Analytics para entender quais conteúdos são mais úteis. Não uso anúncios, Google Signals, nomes, e-mails ou texto livre. Você pode mudar essa escolha a qualquer momento.",
      reject: "Recusar",
      privacy: "Privacidade",
      accept: "Aceitar",
    },
    en: {
      title: "Help improve this site",
      description:
        "With your permission, I use Google Analytics to understand which content is most useful. I do not use ads, Google Signals, names, email addresses, or free-form text. You can change this choice at any time.",
      reject: "Decline",
      privacy: "Privacy",
      accept: "Accept",
    },
  };
  const localizedElementIds = [
    "analytics-consent-title",
    "analytics-consent-description",
    "analytics-consent-accept",
    "analytics-consent-reject",
    "analytics-consent-privacy",
    "privacy-footer-button",
    "privacy-modal-title",
    "close-privacy-modal",
    "privacy-status",
    "privacy-allow",
    "privacy-deny",
    "privacy-contact-button",
  ];

  for (const [locale, html] of [
    ["pt-BR", portugueseHtml],
    ["en", englishHtml],
  ]) {
    const expected = expectedBannerCopy[locale];
    assert.equal(textFromElementById(html, "analytics-consent-title"), expected.title);
    assert.equal(
      textFromElementById(html, "analytics-consent-description"),
      expected.description
    );
    assert.equal(textFromElementById(html, "analytics-consent-reject"), expected.reject);
    assert.equal(textFromElementById(html, "analytics-consent-privacy"), expected.privacy);
    assert.equal(textFromElementById(html, "analytics-consent-accept"), expected.accept);
  }

  for (const id of localizedElementIds) {
    const portugueseText = textFromElementById(portugueseHtml, id);
    const englishText = textFromElementById(englishHtml, id);

    assert.ok(portugueseText, `PT-BR #${id} must not be empty`);
    assert.ok(englishText, `EN #${id} must not be empty`);
    assert.notEqual(englishText, portugueseText, `#${id} must be localized`);
  }
});

test("tracked outbound links expose opaque analytics identifiers only", () => {
  const untrackedConsentIds = [
    "analytics-consent-accept",
    "analytics-consent-reject",
    "analytics-consent-privacy",
    "privacy-footer-button",
    "privacy-allow",
    "privacy-deny",
  ];

  for (const page of pages) {
    const html = readRepositoryFile(page.path);
    const trackedLinks = tagsWithAttributes(html, "a").filter(
      (tag) =>
        tag.attributes.has("data-analytics-id") ||
        tag.attributes.has("data-analytics-group")
    );

    assert.ok(trackedLinks.length > 0, `${page.path} must expose tracked links`);

    for (const link of trackedLinks) {
      const targetId = link.attributes.get("data-analytics-id");
      const targetGroup = link.attributes.get("data-analytics-group");

      assert.ok(targetId, `Tracked link ${link.attributes.get("href")} needs data-analytics-id`);
      assert.ok(
        targetGroup,
        `Tracked link ${link.attributes.get("href")} needs data-analytics-group`
      );
      assert.match(targetId, /^[A-Za-z0-9][A-Za-z0-9_-]*$/);
      assert.match(targetGroup, /^[A-Za-z0-9][A-Za-z0-9_-]*$/);
      assert.doesNotMatch(targetId, /(?:https?:|\/|\?|@|\s)/i);
      assert.doesNotMatch(targetGroup, /(?:https?:|\/|\?|@|\s)/i);
    }

    const trackedGroups = new Set(
      trackedLinks.map((link) => link.attributes.get("data-analytics-group"))
    );
    for (const expectedGroup of [
      "academic-record",
      "professional-profile",
      "publication",
      "project",
      "tool",
    ]) {
      assert.ok(trackedGroups.has(expectedGroup), `${page.path} must track ${expectedGroup} links`);
    }

    for (const id of untrackedConsentIds) {
      const control = findTagById(html, id);
      assert.ok(!control?.attributes.has("data-analytics-id"));
      assert.ok(!control?.attributes.has("data-analytics-group"));
    }
  }
});

test("site script implements consent-gated GA4 with the approved event contract", () => {
  const siteScript = readRepositoryFile("assets/js/site.js");

  assert.match(siteScript, /G-RSJNZZF2XW/);
  assert.match(siteScript, /personal-website:analytics-consent:v1/);
  assert.match(siteScript, /googletagmanager\.com\/gtag\/js/);
  assert.equal((siteScript.match(/googletagmanager\.com\/gtag\/js/g) || []).length, 1);
  assert.equal((siteScript.match(/createElement\(["']script["']\)/g) || []).length, 1);
  assert.match(siteScript, /localStorage\.getItem/);
  assert.match(siteScript, /localStorage\.setItem/);
  assert.match(siteScript, /localStorage\.removeItem/);
  assert.match(siteScript, /JSON\.parse/);
  assert.match(siteScript, /JSON\.stringify/);
  assert.match(siteScript, /updatedAt/);
  assert.match(siteScript, /hasValidConsentTimestamp/);
  assert.match(siteScript, /parsedTimestamp\.toISOString\(\)\s*===\s*value/);
  assert.match(siteScript, /document\.cookie/);
  assert.match(siteScript, /startsWith\(["']_ga["']\)/);
  assert.match(siteScript, /location\.reload\(\)/);
  assert.match(siteScript, /const persistGrantedConsent = \(\) =>/);
  assert.match(siteScript, /persistGrantedConsent\(\)/);
  assert.match(siteScript, /const consentCleared = clearPersistedConsent\(\)/);
  assert.doesNotMatch(siteScript, /persist(?:Granted)?Consent\(CONSENT_DENIED\)/);
  assert.doesNotMatch(
    siteScript,
    /consent\?\.status === CONSENT_GRANTED\s*\|\|\s*consent\?\.status === CONSENT_DENIED/
  );

  assert.match(siteScript, /["']?analytics_storage["']?\s*:\s*["']denied["']/);
  assert.match(siteScript, /["']?analytics_storage["']?\s*:\s*["']granted["']/);
  for (const deniedField of [
    "ad_storage",
    "ad_user_data",
    "ad_personalization",
    "functionality_storage",
    "personalization_storage",
    "security_storage",
  ]) {
    assert.match(
      siteScript,
      new RegExp(`["']?${deniedField}["']?\\s*:\\s*["']denied["']`),
      `${deniedField} must remain denied`
    );
  }
  assert.match(siteScript, /["']?allow_google_signals["']?\s*:\s*false/);
  assert.match(siteScript, /["']?allow_ad_personalization_signals["']?\s*:\s*false/);
  assert.match(siteScript, /["']?send_page_view["']?\s*:\s*false/);
  assert.match(
    siteScript,
    /["']?page_location["']?\s*:\s*`\$\{window\.location\.origin\}\$\{window\.location\.pathname\}`/
  );
  assert.match(siteScript, /["']?page_referrer["']?\s*:\s*["']["']/);
  assert.match(siteScript, /["']event["']\s*,\s*["']page_view["']/);
  assert.match(siteScript, /["']consent["']\s*,\s*["']default["']/);
  assert.match(siteScript, /["']consent["']\s*,\s*["']update["']/);

  assert.match(siteScript, /dataset\.analyticsId|getAttribute\(["']data-analytics-id["']\)/);
  assert.match(siteScript, /dataset\.analyticsGroup|getAttribute\(["']data-analytics-group["']\)/);
  assert.match(siteScript, /dataset\.documentId|getAttribute\(["']data-document-id["']\)/);
  assert.match(siteScript, /dataset\.documentKind|getAttribute\(["']data-document-kind["']\)/);
  assert.match(siteScript, /document\.documentElement\.lang|document\.body\.dataset\.pageLanguage/);
  assert.match(siteScript, /event_callback/);
  assert.match(siteScript, /setTimeout/);
  assert.match(siteScript, /\.checked/);

  for (const eventName of analyticsEvents) {
    assert.match(siteScript, new RegExp(`["']${eventName}["']`));
  }
  for (const parameterName of [
    "target_id",
    "target_group",
    "document_id",
    "document_kind",
    "page_language",
    "target_language",
    "enabled",
  ]) {
    assert.match(siteScript, new RegExp(`\\b${parameterName}\\b`));
  }

  assert.doesNotMatch(
    siteScript,
    /\b(?:email|href|url|link_url|link_text|search|query)\s*:/i,
    "Analytics payloads must not expose URLs, free text, email, or query data"
  );
  assert.match(
    siteScript,
    /(?:getElementById|querySelector)\([^)]*(?:script|gtag\.js|google-analytics-script)[^)]*\)|\b(?:analytics|gtag|googleAnalytics)\w*(?:Loaded|Loading|Requested|Promise)\b/i,
    "The GA script loader must have an idempotency guard"
  );
});
