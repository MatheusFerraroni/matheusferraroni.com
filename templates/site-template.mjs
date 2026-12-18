import { SITE_URL, siteContent } from "../content/site-content.mjs";

const localeSettings = Object.freeze({
  "pt-BR": {
    assetBase: "./assets",
    canonical: `${SITE_URL}/`,
    ogLocale: "pt_BR",
    alternateOgLocale: "en_US",
    socialCard: "social-card-pt-br.png",
  },
  en: {
    assetBase: "../assets",
    canonical: `${SITE_URL}/en/`,
    ogLocale: "en_US",
    alternateOgLocale: "pt_BR",
    socialCard: "social-card-en.png",
  },
});

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const localized = (value, locale) => {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.hasOwn(value, "pt-BR") &&
    Object.hasOwn(value, "en")
  ) {
    return value[locale];
  }

  return value;
};

const text = (value, locale) => escapeHtml(localized(value, locale));

const languageAttribute = (contentLanguage, pageLocale) =>
  contentLanguage && contentLanguage !== pageLocale
    ? ` lang="${escapeHtml(contentLanguage)}"`
    : "";

const externalLinkAttributes = ' target="_blank" rel="noopener noreferrer"';

const analyticsAttributes = (id, group) =>
  ` data-analytics-id="${escapeHtml(id)}" data-analytics-group="${escapeHtml(group)}"`;

const renderContactButton = (locale) =>
  `<button class="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-left transition hover:bg-white/8" id="contact-button" type="button" aria-haspopup="dialog" aria-controls="contact-modal"${analyticsAttributes("contact", "modal")}>${text(siteContent.ui.contact, locale)}</button>`;

const renderContactModal = (locale, assetBase, emailLink) => {
  const emailImage = `<img class="h-auto max-w-full rounded-xl border border-white/10 bg-white/5 p-3" src="${assetBase}/image/email_white.png" alt="${text(siteContent.ui.contactEmailAlt, locale)}">`;

  return `    <div class="fixed inset-0 z-30 hidden items-center justify-center bg-slate-950/75 px-6 backdrop-blur-sm" id="contact-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="contact-modal-title" inert>
      <div class="w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/60 sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-xs font-medium uppercase tracking-[0.28em] text-amber-300/80">${text(siteContent.ui.contact, locale)}</p>
            <h2 class="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white" id="contact-modal-title">${text(siteContent.ui.email, locale)}</h2>
          </div>
          <button class="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-200 transition hover:bg-white/10" id="close-contact-modal" type="button">${text(siteContent.ui.close, locale)}</button>
        </div>
        <div class="mt-6">
          ${emailImage}${emailLink ? `
          <a class="mt-4 inline-block text-sky-300 underline underline-offset-4 hover:text-sky-100" id="contact-email-link" href="${escapeHtml(emailLink)}">Enviar e-mail</a>` : ""}
        </div>
      </div>
    </div>`;
};

const renderLanguageNavigation = (locale) => {
  const isPortuguese = locale === "pt-BR";
  const activeClass = "font-semibold text-white underline decoration-sky-300/80 underline-offset-4";
  const inactiveClass = "text-slate-300 transition hover:text-white";

  return `
        <nav class="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-slate-950/65 px-4 py-3 text-xs uppercase tracking-[0.18em] backdrop-blur-md" aria-label="${text(siteContent.ui.languageNavigation, locale)}">
          <a class="${isPortuguese ? activeClass : inactiveClass}" href="/" hreflang="pt-BR" lang="pt-BR"${analyticsAttributes("pt-BR", "language")}${isPortuguese ? ' aria-current="page"' : ""}>${escapeHtml(siteContent.ui.portuguese)}</a>
          <span class="text-slate-500" aria-hidden="true">|</span>
          <a class="${isPortuguese ? inactiveClass : activeClass}" href="/en/" hreflang="en" lang="en"${analyticsAttributes("en", "language")}${isPortuguese ? "" : ' aria-current="page"'}>${escapeHtml(siteContent.ui.english)}</a>
        </nav>`;
};

const renderTopics = (locale) =>
  siteContent.topics
    .map(
      (topic) => `
              <span id="topic-${escapeHtml(topic.id)}" class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                ${text(topic.label, locale)}
              </span>`,
    )
    .join("");

const renderQuickLinks = (locale) =>
  siteContent.quickLinks
    .map(
      (link) => `
              <a class="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 transition hover:bg-white/8" href="${escapeHtml(siteContent.links[link.linkKey])}"${analyticsAttributes(link.id, "professional-profile")}${externalLinkAttributes}>${text(link.label, locale)}</a>`,
    )
    .join("");

const renderToolLinks = () =>
  siteContent.tools
    .map(
      (tool) => `
          <a class="block rounded-2xl border border-white/8 bg-white/4 px-4 py-3 transition hover:bg-white/8" href="${escapeHtml(siteContent.links[tool.linkKey])}" id="tool-${escapeHtml(tool.id)}"${analyticsAttributes(tool.id, "tool")}${externalLinkAttributes}>${escapeHtml(tool.label)}</a>`,
    )
    .join("");

const renderResearchSupervision = (supervision, locale) => {
  if (!supervision) {
    return "";
  }

  return `
              <section class="mt-4 border-t border-white/8 pt-4">
                <h4 class="font-semibold text-white">${text(supervision.heading, locale)}</h4>
                <p class="mt-2 text-sm leading-7 text-slate-300 sm:text-base">${text(supervision.description, locale)}</p>
                <ul class="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-300 sm:text-base">${supervision.works.map((work) => `
                  <li>
                    <strong class="font-semibold text-white">${text(work.placement, locale)} — ${escapeHtml(work.author)}</strong>
                    <cite class="block">${text(work.title, locale)}</cite>
                  </li>`).join("")}
                </ul>
                <p class="mt-3 text-sm">
                  <a class="text-sky-200 underline underline-offset-4 hover:text-white" href="${escapeHtml(supervision.rankingUrl)}"${externalLinkAttributes}>${text(supervision.rankingLabel, locale)}</a>
                </p>
              </section>`;
};

const renderFeaturedExperience = (locale) =>
  siteContent.experience.featured
    .map(
      (experience) => `
            <div id="experience-${escapeHtml(experience.id)}" class="rounded-[1.5rem] border border-white/8 bg-white/3 p-5">
              <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 class="text-xl font-semibold text-white">${text(experience.role, locale)}</h3>
                <span class="text-sm text-sky-200/80">${text(experience.period, locale)}</span>
              </div>
              <p class="mt-3 text-sm leading-7 text-slate-300 sm:text-base">${text(experience.description, locale)}</p>${
                experience.highlights?.length
                  ? `
              <ul class="mt-3 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-300 sm:text-base">${experience.highlights
                .map((highlight) => `
                <li>${text(highlight, locale)}</li>`)
                .join("")}
              </ul>`
                  : ""
              }${renderResearchSupervision(experience.researchSupervision, locale)}
            </div>`,
    )
    .join("");

const renderPreviousExperience = (locale) =>
  siteContent.experience.previous
    .map(
      (experience) => `
                <li id="experience-${escapeHtml(experience.id)}">
                  <p><span class="font-semibold text-white">${escapeHtml(experience.organization)}</span> · ${text(experience.role, locale)} · ${text(experience.period, locale)}</p>${
                    experience.description
                      ? `
                  <p class="mt-1 text-slate-400">${text(experience.description, locale)}</p>`
                      : ""
                  }
                </li>`,
    )
    .join("");

const renderAcademicWork = (education, locale) => {
  const { academicWork } = education;
  if (!academicWork) {
    return "";
  }

  const committee = new Intl.ListFormat(locale, {
    style: "long",
    type: "conjunction",
  }).format(academicWork.committee);
  const grade = academicWork.grade
    ? `
                  <div><dt class="inline font-semibold text-white">${text(siteContent.ui.grade, locale)}:</dt> <dd class="inline">${text(academicWork.grade, locale)}</dd></div>`
    : "";
  const documents = academicWork.documents
    .map(
      (document) => `
                <a class="inline-flex items-center justify-center rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-2 text-center text-sm font-medium text-sky-100 transition hover:bg-sky-300/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300" id="academic-document-${escapeHtml(document.id)}" href="${localeSettings[locale].assetBase}/${escapeHtml(document.path)}" download="${escapeHtml(document.downloadName)}" data-document-id="${escapeHtml(document.id)}" data-document-kind="${escapeHtml(document.kind)}">${text(document.label, locale)}</a>`,
    )
    .join("");
  const records = academicWork.records
    .map(
      (record) => `
                <a class="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center text-sm font-medium text-sky-200 transition hover:bg-white/8 hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300" id="academic-record-${escapeHtml(record.id)}" href="${escapeHtml(record.url)}"${analyticsAttributes(record.id, "academic-record")}${externalLinkAttributes}>${text(record.label, locale)}</a>`,
    )
    .join("");

  return `
              <section class="mt-4 border-t border-white/8 pt-4" aria-labelledby="education-${escapeHtml(education.id)}-degree academic-work-${escapeHtml(education.id)}-title">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200/80" id="academic-work-${escapeHtml(education.id)}-title">${text(siteContent.ui.academicWork, locale)}</p>
                <p class="mt-2 text-sm leading-7 text-slate-200 sm:text-base"><cite class="font-medium not-italic text-white"${languageAttribute(academicWork.titleLanguage, locale)}>${text(academicWork.title, locale)}</cite></p>
                <dl class="mt-3 grid gap-2 text-sm leading-6 text-slate-300 sm:text-base">
                  <div><dt class="inline font-semibold text-white">${text(siteContent.ui.defense, locale)}:</dt> <dd class="inline">${text(academicWork.defenseDate, locale)}</dd></div>
                  <div><dt class="inline font-semibold text-white">${text(siteContent.ui.advisor, locale)}:</dt> <dd class="inline">${escapeHtml(education.advisor)}</dd></div>
                  <div><dt class="inline font-semibold text-white">${text(siteContent.ui.examinationCommittee, locale)}:</dt> <dd class="inline">${escapeHtml(committee)}</dd></div>${grade}
                </dl>
                <div class="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">${documents}${records}
                </div>
              </section>`;
};

const renderEducation = (locale) =>
  siteContent.education
    .map((education) => {
      const advisor = education.academicWork
        ? ""
        : ` ${text(siteContent.ui.advisor, locale)}: ${escapeHtml(education.advisor)}.`;
      const description = education.description
        ? `
              <p class="mt-2 text-sm leading-7 text-slate-300 sm:text-base">${text(education.description, locale)}</p>`
        : "";

      return `
            <div id="education-${escapeHtml(education.id)}" class="rounded-[1.5rem] border border-white/8 bg-white/3 p-5">
              <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 class="text-xl font-semibold text-white" id="education-${escapeHtml(education.id)}-degree">${text(education.degree, locale)}</h3>
                <span class="text-sm text-sky-200/80">${text(education.period, locale)}</span>
              </div>
              <p class="mt-3 text-sm leading-7 text-slate-300 sm:text-base">${escapeHtml(education.institution)}.${advisor}</p>${description}${renderAcademicWork(education, locale)}
            </div>`;
    })
    .join("");

const renderSkillGroups = (locale) =>
  siteContent.skillGroups
    .map(
      (group) => `
            <div id="skill-group-${escapeHtml(group.id)}" class="rounded-[1.5rem] border border-white/8 bg-white/3 p-5">
              <ul class="grid gap-4 text-sm leading-7 text-slate-300 sm:text-base">${group.items
                .map(
                  (skill) => `
                <li id="skill-${escapeHtml(skill.id)}"><span class="font-semibold text-white">${text(skill.label, locale)}</span> · ${text(skill.value, locale)}</li>`,
                )
                .join("")}
              </ul>
            </div>`,
    )
    .join("");

const renderPublicationLinks = () => `
            <a class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-200 transition hover:bg-white/8 hover:text-sky-100" href="${escapeHtml(siteContent.links.scholar)}"${analyticsAttributes("google-scholar", "professional-profile")}${externalLinkAttributes}>Google Scholar</a>
            <a class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-200 transition hover:bg-white/8 hover:text-sky-100" href="${escapeHtml(siteContent.links.lattes)}"${analyticsAttributes("lattes", "professional-profile")}${externalLinkAttributes}>Lattes</a>
            <a class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-200 transition hover:bg-white/8 hover:text-sky-100" href="${escapeHtml(siteContent.links.dblp)}"${analyticsAttributes("dblp", "professional-profile")}${externalLinkAttributes}>DBLP</a>`;

const renderPublications = (locale) =>
  siteContent.publications
    .map(
      (yearGroup) => `
            <section id="${escapeHtml(yearGroup.id)}">
              <p class="text-sm font-medium uppercase tracking-[0.24em] text-sky-200/75">${escapeHtml(yearGroup.year)}</p>
              <div class="mt-3 space-y-5">${yearGroup.items
                .map(
                  (publication) => `
                <div id="publication-${escapeHtml(publication.id)}">
                  <h3 class="text-lg font-semibold text-white"${languageAttribute(publication.titleLanguage, locale)}>${escapeHtml(publication.title)}</h3>
                  <p class="mt-2">${text(publication.venue, locale)}${publication.description ? `. ${text(publication.description, locale)}` : ""}</p>${
                    publication.link
                      ? `
                  <a class="mt-2 inline-block text-sm text-sky-200 transition hover:text-sky-100" href="${escapeHtml(publication.link.url)}"${analyticsAttributes(publication.id, "publication")}${externalLinkAttributes}>${escapeHtml(publication.link.label)}</a>`
                      : ""
                  }
                </div>`,
                )
                .join("")}
              </div>
            </section>`,
    )
    .join("");

const renderProjectDetails = (project, locale) => {
  const details = [
    [siteContent.ui.problem, project.problem],
    [siteContent.ui.contribution, project.contribution],
    [siteContent.ui.status, project.status],
  ].filter(([, value]) => value);

  if (!details.length) {
    return "";
  }

  return `
              <dl class="mt-4 grid gap-3 text-sm leading-7 text-slate-300">${details
                .map(
                  ([label, value]) => `
                <div><dt class="inline font-semibold text-white">${text(label, locale)}:</dt> <dd class="inline">${text(value, locale)}</dd></div>`,
                )
                .join("")}
              </dl>`;
};

const renderProjects = (locale) =>
  siteContent.projects
    .map(
      (project) => `
            <div id="project-${escapeHtml(project.id)}" class="rounded-[1.5rem] border border-white/8 bg-white/3 p-5">
              <h3 class="text-xl font-semibold text-white"${languageAttribute(project.nameLanguage, locale)}>${escapeHtml(project.name)}</h3>
              <p class="mt-1 text-sm text-sky-200/80">${text(project.subtitle, locale)}</p>
              <p class="mt-3 text-sm leading-7 text-slate-300">${text(project.description, locale)}</p>${renderProjectDetails(project, locale)}${
                project.technologies
                  ? `
              <p class="mt-3 text-sm leading-7 text-slate-300">${text(siteContent.ui.technologies, locale)}: ${escapeHtml(project.technologies)}.</p>`
                  : ""
              }${
                project.links?.length
                  ? `
              <div class="mt-3 flex flex-wrap gap-3">${project.links
                .map(
                  (link, linkIndex) => `
                <a class="text-sm text-sky-200 transition hover:text-sky-100" href="${escapeHtml(link.url)}"${analyticsAttributes(`${project.id}-${link.kind ?? `link-${linkIndex + 1}`}`, "project")}${externalLinkAttributes}>${link.kind === "repository" ? text(siteContent.ui.repository, locale) : escapeHtml(link.label)}</a>`,
                )
                .join("")}
              </div>`
                  : ""
              }
            </div>`,
    )
    .join("");

const renderFeaturedAwards = (locale) =>
  siteContent.awards.featured
    .map(
      (award) => `
            <div id="award-${escapeHtml(award.id)}" class="rounded-[1.5rem] border border-sky-300/20 bg-sky-300/8 p-5">
              <p class="text-sm font-medium uppercase tracking-[0.24em] text-sky-200/80">${escapeHtml(award.year)}</p>
              <h3 class="mt-3 text-xl font-semibold text-white"${languageAttribute(award.titleLanguage, locale)}>${text(award.title, locale)}</h3>
              <p class="mt-3 text-sm leading-7 text-slate-300 sm:text-base">${text(siteContent.ui.work, locale)}: <span${languageAttribute(award.workTitleLanguage, locale)}>${escapeHtml(award.workTitle)}</span>.</p>
            </div>`,
    )
    .join("");

const renderOtherAwards = (locale) =>
  siteContent.awards.other
    .map(
      (award) => `
              <li id="award-${escapeHtml(award.id)}"><span class="font-semibold text-white">${escapeHtml(award.year)}:</span> ${text(award.description, locale)}</li>`,
    )
    .join("");

const createStructuredData = (locale, canonical) => {
  const localizedPersonDescription = localized(siteContent.person.description, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: siteContent.person.name,
        inLanguage: ["pt-BR", "en"],
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${canonical}#profile-page`,
        url: canonical,
        name: localized(siteContent.person.title, locale),
        description: localizedPersonDescription,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: siteContent.person.name,
        url: `${SITE_URL}/`,
        description: localizedPersonDescription,
        jobTitle: localized(siteContent.person.jobTitles, locale),
        knowsAbout: localized(siteContent.person.knowsAbout, locale),
        worksFor: [
          { "@type": "CollegeOrUniversity", name: "Universidade de Marília (UNIMAR)" },
        ],
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Universidade Estadual de Campinas (UNICAMP)",
        },
        sameAs: [
          siteContent.links.linkedin,
          siteContent.links.lattes,
          siteContent.links.scholar,
          siteContent.links.github,
          siteContent.links.dblp,
          siteContent.links.fapesp,
        ],
      },
    ],
  };
};

export const renderPage = (locale) => {
  const settings = localeSettings[locale];

  if (!settings) {
    throw new Error(`Unsupported locale: ${locale}`);
  }

  const title = localized(siteContent.person.title, locale);
  const description = localized(siteContent.person.description, locale);
  const socialCardAlt = localized(siteContent.person.socialCardAlt, locale);
  const socialCardUrl = `${SITE_URL}/assets/image/${settings.socialCard}`;
  const structuredData = JSON.stringify(
    createStructuredData(locale, settings.canonical),
    null,
    2,
  ).replaceAll("<", "\\u003c");

  return `<!DOCTYPE html>
<!-- Generated by scripts/build-site.mjs. Do not edit this file directly. -->
<html lang="${escapeHtml(locale)}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="author" content="${escapeHtml(siteContent.person.name)}">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#020617">
    <title>${escapeHtml(title)}</title>

    <link rel="canonical" href="${escapeHtml(settings.canonical)}">
    <link rel="alternate" hreflang="pt-BR" href="${SITE_URL}/">
    <link rel="alternate" hreflang="en" href="${SITE_URL}/en/">
    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/">

    <meta property="og:type" content="profile">
    <meta property="og:site_name" content="${escapeHtml(siteContent.person.name)}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${escapeHtml(settings.canonical)}">
    <meta property="og:locale" content="${escapeHtml(settings.ogLocale)}">
    <meta property="og:locale:alternate" content="${escapeHtml(settings.alternateOgLocale)}">
    <meta property="og:image" content="${escapeHtml(socialCardUrl)}">
    <meta property="og:image:secure_url" content="${escapeHtml(socialCardUrl)}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${escapeHtml(socialCardAlt)}">
    <meta property="profile:first_name" content="Matheus">
    <meta property="profile:last_name" content="Ferraroni Sanches">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${escapeHtml(socialCardUrl)}">
    <meta name="twitter:image:alt" content="${escapeHtml(socialCardAlt)}">

    <link rel="icon" type="image/svg+xml" href="${settings.assetBase}/favicon_io/favicon.svg">
    <link rel="icon" type="image/png" sizes="96x96" href="${settings.assetBase}/favicon_io/favicon-96x96.png">
    <link rel="apple-touch-icon" sizes="180x180" href="${settings.assetBase}/favicon_io/apple-touch-icon.png">
    <link rel="manifest" href="${settings.assetBase}/favicon_io/site.webmanifest">
    <link rel="icon" href="${settings.assetBase}/favicon_io/favicon.ico" sizes="any">
    <link rel="stylesheet" href="${settings.assetBase}/css/styles.css">

    <script type="application/ld+json">
${structuredData}
    </script>
  </head>
  <body data-page-language="${escapeHtml(locale)}">
    <div class="canvas-layer" id="sketch-root" aria-hidden="true"></div>

    <main class="relative z-10 min-h-screen">
      <div class="mx-auto flex w-full max-w-7xl flex-col items-stretch gap-3 px-6 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
${renderLanguageNavigation(locale)}
        <label class="z-20 flex items-center justify-center gap-3 rounded-full border border-white/10 bg-slate-950/65 px-4 py-3 text-xs font-medium uppercase tracking-[0.24em] text-slate-100 backdrop-blur-md sm:justify-start">
          <input id="toggle-flow-field" type="checkbox" class="h-4 w-4 rounded border-white/20 bg-transparent accent-sky-300"${analyticsAttributes("flow-field", "preference")}>
          <span>${text(siteContent.ui.flowField, locale)}</span>
        </label>
      </div>

      <section class="mx-auto flex min-h-[calc(100vh-3.75rem)] w-full max-w-7xl items-end px-6 py-12 sm:px-10 sm:py-14 lg:px-16">
        <div class="mt-10 grid max-w-6xl gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
          <div>
            <h1 class="max-w-5xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">${escapeHtml(siteContent.person.name)}</h1>
            <p class="mt-5 text-lg font-medium leading-8 text-sky-200 sm:text-xl">${text(siteContent.person.headline, locale)}</p>
            <p class="mt-6 max-w-4xl text-base leading-8 text-slate-200/90 sm:text-lg">${text(siteContent.person.summary, locale)}</p>
            <div class="mt-8 flex flex-wrap gap-3">${renderTopics(locale)}
            </div>
          </div>

          <aside class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8" aria-label="${text(siteContent.ui.quickAccess, locale)}">
            <p class="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-amber-300/80">${text(siteContent.ui.quickAccess, locale)}</p>
            <div class="grid gap-3 text-sm leading-6 text-slate-200">${renderQuickLinks(locale)}
              <a class="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 transition hover:bg-white/8" href="${escapeHtml(siteContent.links.linkedin)}" id="linkedin-link"${analyticsAttributes("linkedin", "professional-profile")}${externalLinkAttributes}>LinkedIn</a>
              <button class="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-left transition hover:bg-white/8" id="tools-button" type="button" aria-haspopup="dialog" aria-controls="tools-modal"${analyticsAttributes("tools", "modal")}>${text(siteContent.ui.tools, locale)}</button>
              ${renderContactButton(locale)}
            </div>
          </aside>
        </div>
      </section>

      <section class="mx-auto grid w-full max-w-7xl gap-5 px-6 pb-24 sm:px-10 lg:px-16">
        <article id="experience" class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8">
          <h2 class="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">${text(siteContent.sectionTitles.experience, locale)}</h2>
          <div class="mt-6 grid gap-6">${renderFeaturedExperience(locale)}
            <div class="rounded-[1.5rem] border border-white/8 bg-white/3 p-5">
              <h3 class="text-xl font-semibold text-white">${text(siteContent.sectionTitles.previousExperience, locale)}</h3>
              <ul class="mt-4 grid gap-3 text-sm leading-7 text-slate-300 sm:text-base">${renderPreviousExperience(locale)}
              </ul>
            </div>
          </div>
        </article>

        <article id="education" class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8">
          <h2 class="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">${text(siteContent.sectionTitles.education, locale)}</h2>
          <div class="mt-6 grid gap-5">${renderEducation(locale)}
          </div>
        </article>

        <article id="skills" class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8">
          <h2 class="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">${text(siteContent.sectionTitles.skills, locale)}</h2>
          <div class="mt-6 grid gap-5 lg:grid-cols-2">${renderSkillGroups(locale)}
          </div>
        </article>

        <article id="publications" class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8">
          <h2 class="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">${text(siteContent.sectionTitles.publications, locale)}</h2>
          <div class="mt-6 flex flex-wrap gap-3">${renderPublicationLinks()}
          </div>
          <div class="mt-6 space-y-8 text-sm leading-7 text-slate-300 sm:text-base">${renderPublications(locale)}
          </div>
        </article>

        <article id="projects" class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8">
          <h2 class="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">${text(siteContent.sectionTitles.projects, locale)}</h2>
          <div class="mt-6 grid gap-5 lg:grid-cols-2">${renderProjects(locale)}
          </div>
        </article>

        <article id="awards" class="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur-md sm:p-8">
          <h2 class="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">${text(siteContent.sectionTitles.awards, locale)}</h2>
          <div class="mt-6 grid gap-5 lg:grid-cols-2">${renderFeaturedAwards(locale)}
          </div>
          <div class="mt-5 rounded-[1.5rem] border border-white/8 bg-white/3 p-5">
            <ul class="grid gap-3 text-sm leading-7 text-slate-300 sm:text-base">${renderOtherAwards(locale)}
            </ul>
          </div>
        </article>
      </section>
    </main>

    <footer class="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-6 pb-10 sm:px-10 lg:px-16">
      <button class="rounded-full border border-white/10 bg-slate-950/65 px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md transition hover:bg-white/10 hover:text-white" id="privacy-footer-button" type="button" aria-haspopup="dialog" aria-controls="privacy-modal">${text(siteContent.privacy.privacy, locale)}</button>
    </footer>

    <aside class="fixed inset-x-0 bottom-0 z-20 hidden px-4 pb-8 sm:px-6 sm:pb-10" id="analytics-consent-banner" aria-labelledby="analytics-consent-title" aria-describedby="analytics-consent-description" aria-hidden="true" inert>
      <div class="mx-auto w-full max-w-3xl rounded-[2rem] border border-sky-300/35 bg-slate-800/95 p-5 shadow-2xl shadow-slate-950/80 ring-1 ring-sky-300/20 backdrop-blur-md sm:p-6">
        <h2 class="text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl" id="analytics-consent-title">${text(siteContent.privacy.bannerTitle, locale)}</h2>
        <p class="mt-2 text-sm leading-6 text-slate-200 sm:text-base" id="analytics-consent-description">${text(siteContent.privacy.bannerText, locale)}</p>
        <div class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button class="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10" id="analytics-consent-reject" type="button">${text(siteContent.privacy.reject, locale)}</button>
          <button class="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10" id="analytics-consent-privacy" type="button" aria-haspopup="dialog" aria-controls="privacy-modal">${text(siteContent.privacy.bannerPrivacy, locale)}</button>
          <button class="rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-2 text-sm font-medium text-sky-100 transition hover:bg-sky-300/20" id="analytics-consent-accept" type="button">${text(siteContent.privacy.accept, locale)}</button>
        </div>
      </div>
    </aside>

    <div class="fixed inset-0 z-30 hidden items-center justify-center bg-slate-950/75 px-6 backdrop-blur-sm" id="tools-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="tools-modal-title" inert>
      <div class="w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/60 sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-xs font-medium uppercase tracking-[0.28em] text-amber-300/80">${text(siteContent.ui.quickAccess, locale)}</p>
            <h2 class="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white" id="tools-modal-title">${text(siteContent.ui.tools, locale)}</h2>
          </div>
          <button class="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-200 transition hover:bg-white/10" id="close-tools-modal" type="button">${text(siteContent.ui.close, locale)}</button>
        </div>
        <div class="mt-6 grid gap-3 text-sm leading-6 text-slate-200">${renderToolLinks()}
        </div>
      </div>
    </div>

${renderContactModal(locale, settings.assetBase)}

    <div class="fixed inset-0 z-30 hidden items-center justify-center overflow-y-auto bg-slate-950/75 px-4 py-6 backdrop-blur-sm sm:px-6" id="privacy-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="privacy-modal-title" inert>
      <div class="my-auto max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/60 sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-xs font-medium uppercase tracking-[0.28em] text-amber-300/80">${text(siteContent.privacy.modalEyebrow, locale)}</p>
            <h2 class="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white" id="privacy-modal-title">${text(siteContent.privacy.modalTitle, locale)}</h2>
          </div>
          <button class="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-200 transition hover:bg-white/10" id="close-privacy-modal" type="button">${text(siteContent.ui.close, locale)}</button>
        </div>
        <div class="mt-6 space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
          <p>${text(siteContent.privacy.introduction, locale)}</p>
          <p>${text(siteContent.privacy.collectedData, locale)}</p>
          <p>${text(siteContent.privacy.retention, locale)}</p>
          <p>${text(siteContent.privacy.safeguards, locale)}</p>
          <p>${text(siteContent.privacy.controller, locale)}</p>
          <p>${text(siteContent.privacy.choiceStorage, locale)}</p>
          <p><a class="text-sky-200 underline decoration-sky-300/60 underline-offset-4 transition hover:text-sky-100" href="https://policies.google.com/technologies/partner-sites?hl=${locale === "pt-BR" ? "pt-BR" : "en"}" target="_blank" rel="noopener noreferrer">${text(siteContent.privacy.googleInformation, locale)}</a></p>
        </div>
        <p class="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200" id="privacy-status" data-status-undecided="${text(siteContent.privacy.statusUndecided, locale)}" data-status-granted="${text(siteContent.privacy.statusGranted, locale)}" data-status-denied="${text(siteContent.privacy.statusDenied, locale)}" aria-live="polite">${text(siteContent.privacy.currentStatus, locale)} <span>${text(siteContent.privacy.statusUndecided, locale)}</span></p>
        <div class="mt-6 grid gap-3 sm:grid-cols-3">
          <button class="rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-3 text-sm font-medium text-sky-100 transition hover:bg-sky-300/20" id="privacy-deny" type="button">${text(siteContent.privacy.denyAnalytics, locale)}</button>
          <button class="rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10" id="privacy-contact-button" type="button" aria-haspopup="dialog" aria-controls="contact-modal">${text(siteContent.privacy.contact, locale)}</button>
          <button class="rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-3 text-sm font-medium text-sky-100 transition hover:bg-sky-300/20" id="privacy-allow" type="button">${text(siteContent.privacy.allowAnalytics, locale)}</button>
        </div>
      </div>
    </div>

    <script defer src="${settings.assetBase}/vendor/p5/p5.min.js"></script>
    <script defer src="${settings.assetBase}/js/sketch.js"></script>
    <script defer src="${settings.assetBase}/js/site.js"></script>
  </body>
</html>
`;
};

export const magaChessPath = "/apps/MaGaChess";
export const magaChessPrivacyPath = `${magaChessPath}/privacidade`;

const appLinkClass = "text-sky-300 underline underline-offset-4 hover:text-sky-100";

const renderMaGaChessPage = ({ path, title, description, content }) => `<!DOCTYPE html>
<!-- Generated by scripts/build-site.mjs. Do not edit this file directly. -->
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="theme-color" content="#020617">
    <title>${escapeHtml(title)}</title>
    <link rel="canonical" href="${SITE_URL}${path}">
    <link rel="icon" type="image/svg+xml" href="/assets/favicon_io/favicon.svg">
    <link rel="stylesheet" href="/assets/css/styles.css">
  </head>
  <body data-page-language="pt-BR" class="text-slate-200">
    <header class="mx-auto w-full max-w-4xl px-6 pt-4 sm:px-10">
      <a class="text-sm font-medium text-sky-200 hover:text-white" href="/">${escapeHtml(siteContent.person.name)}</a>
    </header>
    <main class="mx-auto w-full max-w-4xl px-6 pt-6 pb-16 sm:px-10">
      <article class="rounded-[2rem] border border-white/10 bg-slate-950/65 p-6 text-base leading-7 sm:p-10">
        <h1 class="mb-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">${escapeHtml(title)}</h1>${content}
      </article>
    </main>

${renderContactModal("pt-BR", "/assets", "mailto:matheussanches531@gmail.com")}

    <script defer src="/assets/js/site.js"></script>
  </body>
</html>
`;

const renderAppSection = (title, content) => `
        <section class="mt-7 grid gap-3 border-t border-white/10 pt-6">
          <h2 class="text-xl font-semibold text-white">${title}</h2>${content}
        </section>`;

export const renderMaGaChessApp = () => renderMaGaChessPage({
  path: magaChessPath,
  title: "MaGa Chess",
  description: "Xadrez para iPhone, iPad, celulares e tablets Android, com bots, revisão de partidas e comentários em voz de um treinador em português.",
  content: `
        <p>Xadrez para iPhone e iPad, além de celulares e tablets Android. Jogue contra bots de diferentes estilos e níveis, revise cada lance e ouça os comentários do treinador em português.</p>
        <ul class="my-5 list-disc space-y-2 pl-5">
          <li>Jogue contra bots ou com outra pessoa no mesmo aparelho.</li>
          <li>Jogue por proximidade pela rede local com outro aparelho compatível.</li>
          <li>Revise partidas com avaliação, sugestões de lances e comentários em voz.</li>
          <li>Guarde seu histórico, importe e exporte partidas em PGN.</li>
        </ul>
        <p>As partidas contra bots, a análise e as vozes funcionam offline. Quando houver um anúncio disponível, ele pode aparecer antes da revisão. A compra opcional <strong>Remover anúncios</strong> elimina esses intersticiais.</p>${renderAppSection("Suporte", `
          <p>Para relatar um problema, tirar dúvidas ou enviar sugestões, use o botão <strong>Contato</strong> desta página.</p>
          <div>${renderContactButton("pt-BR")}</div>
          <p><a class="${appLinkClass}" href="${SITE_URL}${magaChessPrivacyPath}">Política de privacidade do MaGa Chess</a></p>`)}`,
});

export const renderMaGaChessPrivacy = () => renderMaGaChessPage({
  path: magaChessPrivacyPath,
  title: "Política de privacidade do MaGa Chess",
  description: "Política de privacidade do MaGa Chess para iPhone, iPad e Android, com informações sobre dados locais, partidas por proximidade, anúncios e compras.",
  content: `
        <p>Esta política se aplica ao MaGa Chess para iPhone, iPad e Android. O responsável pelo aplicativo é Matheus Ferraroni Sanches. Esta versão entra em vigor na data de sua publicação nesta página.</p>${renderAppSection("Partidas e dados no aparelho", `
          <p>O MaGa Chess guarda no aparelho suas partidas, preferências, perfis de bots e nome de exibição para operar o jogo e preservar seu progresso. A análise das partidas e a síntese das vozes incluídas no app são executadas no aparelho.</p>
          <p>Você pode excluir partidas pela <strong>Biblioteca</strong>, alterar suas preferências em <strong>Configurações</strong> e remover os dados locais ao apagar o aplicativo. No Android, você também pode limpar os dados do MaGa Chess nas configurações do sistema. Quando você exporta uma partida em PGN, o arquivo segue para o destino que escolher. Cópias exportadas e eventuais backups seguem as configurações do aparelho e do serviço utilizado.</p>`)}${renderAppSection("Partidas por proximidade", `
          <p>Quando você abre uma sala por proximidade, o nome de exibição do anfitrião e o identificador da sala ficam disponíveis na rede local para que o outro jogador encontre a partida. Após o pareamento, os aparelhos trocam nomes de exibição, identificadores da sessão e lances por uma conexão autenticada e criptografada. Quando os dois jogadores mantêm o chat ativado, os aparelhos também trocam as frases e os emojis escolhidos. O outro jogador pode manter sua própria cópia da partida.</p>`)}${renderAppSection("Anúncios e escolhas de privacidade", `
          <p>Nas versões com publicidade ativa, o MaGa Chess usa o Google AdMob e a plataforma de consentimento do Google. O app solicita anúncios sem personalização. O Google pode receber o endereço IP, a localização aproximada derivada, identificadores disponíveis do dispositivo, informações sobre anúncios e interações e dados de diagnóstico e desempenho. Essas informações podem ser processadas pelo Google e seus parceiros para exibir e medir anúncios, prevenir fraude e operar o serviço.</p>
          <p>As escolhas de consentimento variam conforme a região. Quando disponíveis, elas podem ser revistas em <strong>Opções de privacidade dos anúncios</strong>, nas configurações do app. A revisão funciona quando o anúncio está indisponível. No Android, quando há um anúncio pronto, você pode escolher entre <strong>Abrir revisão</strong> e <strong>Ver anúncio e revisar</strong>.</p>
          <p><a class="${appLinkClass}" href="https://policies.google.com/privacy">Política de privacidade do Google</a> · <a class="${appLinkClass}" href="https://policies.google.com/technologies/partner-sites">Como o Google usa dados de apps parceiros</a></p>`)}${renderAppSection("Compra para remover anúncios", `
          <p>A compra opcional <strong>Remover anúncios</strong> é processada pela App Store no iPhone e no iPad, ou pela Google Play no Android. O MaGa Chess consulta os dados da transação por meio do StoreKit ou do Google Play Billing para confirmar e restaurar seu direito à remoção de anúncios.</p>
          <p>No Android, o MaGa Chess verifica a assinatura do comprovante fornecido pela Google Play e guarda uma cópia dele no armazenamento privado do app. Esse comprovante inclui dados da transação, como o identificador do produto, o estado da compra e o token da compra. Ele permite reconhecer o benefício offline. O app atualiza o comprovante ao verificar uma compra válida e remove a cópia local quando a consulta à loja confirma que a compra deixou de constar para a conta consultada. Você também pode remover essa cópia ao apagar os dados do app.</p>
          <p>Para recuperar uma compra anterior, use <strong>Restaurar compras</strong> com a mesma conta Apple ou Google usada na compra. O processamento do pagamento e o histórico da loja seguem as políticas da respectiva plataforma.</p>
          <p><a class="${appLinkClass}" href="https://www.apple.com/legal/privacy/">Política de privacidade da Apple</a> · <a class="${appLinkClass}" href="https://policies.google.com/privacy">Política de privacidade do Google</a></p>`)}${renderAppSection("Contato e direitos", `
          <p>Para dúvidas sobre privacidade ou para solicitar, conforme aplicável, confirmação do tratamento, acesso, correção ou exclusão de dados pessoais, use o botão <strong>Contato</strong> desta página.</p>
          <div>${renderContactButton("pt-BR")}</div>`)}`,
});

export const final36Path = "/apps/Final36";
export const final36PrivacyPath = `${final36Path}/privacidade`;

export const renderFinal36App = () => renderMaGaChessPage({
  path: final36Path,
  title: "Final 36",
  description: "Suporte do Final 36, simulador de voo para dispositivos móveis.",
  content: `
        <p>Final 36 é um simulador de voo com aeronaves e cenários para explorar no aparelho.</p>${renderAppSection("Suporte", `
          <p>Para relatar problemas, tirar dúvidas ou enviar sugestões, use o botão <strong>Contato</strong> desta página. Se possível, informe o modelo do aparelho, a versão do sistema e os passos para reproduzir o problema.</p>
          <div>${renderContactButton("pt-BR")}</div>
          <p><a class="${appLinkClass}" href="${final36PrivacyPath}">Política de privacidade do Final 36</a></p>`)}`,
});

export const renderFinal36Privacy = () => renderMaGaChessPage({
  path: final36PrivacyPath,
  title: "Política de privacidade do Final 36",
  description: "Informações sobre dados locais, mapas opcionais e compras no Final 36.",
  content: `
        <p>Esta política se aplica ao Final 36. O responsável pelo aplicativo é Matheus Ferraroni Sanches. Esta versão entra em vigor na data de sua publicação nesta página.</p>${renderAppSection("Dados no aparelho", `
          <p>O jogo guarda localmente preferências, progresso e dados necessários para retomar sessões. Cenários adicionais solicitados pelo jogador também são armazenados no aparelho. A remoção do aplicativo pode apagar esses dados locais, sujeitos às configurações de backup do sistema.</p>`)}${renderAppSection("Mapas opcionais", `
          <p>Ao solicitar um cenário adicional, o jogo acessa o serviço de mapas OpenFreeMap. O provedor recebe as solicitações das partes do mapa necessárias, incluindo o endereço IP da conexão. O tratamento pelo provedor segue sua própria política.</p>
          <p><a class="${appLinkClass}" href="https://openfreemap.org/privacy/">Política de privacidade do OpenFreeMap</a></p>`)}${renderAppSection("Compras", `
          <p>As compras na versão iOS são processadas pela Apple. A loja fornece informações da transação necessárias para verificar e restaurar os direitos de compra. O tratamento de dados de pagamento pela Apple segue sua política.</p>
          <p><a class="${appLinkClass}" href="https://www.apple.com/legal/privacy/">Política de privacidade da Apple</a></p>`)}${renderAppSection("Contato e direitos", `
          <p>Para dúvidas ou solicitações sobre privacidade, use o botão <strong>Contato</strong> desta página.</p>
          <div>${renderContactButton("pt-BR")}</div>`)}`,
});

export const renderSitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
  </url>
  <url>
    <loc>${SITE_URL}/en/</loc>
  </url>
  <url>
    <loc>${SITE_URL}${magaChessPath}</loc>
  </url>
  <url>
    <loc>${SITE_URL}${magaChessPrivacyPath}</loc>
  </url>
  <url>
    <loc>${SITE_URL}${final36Path}</loc>
  </url>
  <url>
    <loc>${SITE_URL}${final36PrivacyPath}</loc>
  </url>
</urlset>
`;

export const renderRobots = () => `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
