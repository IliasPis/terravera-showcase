import { html } from './html.js';
import { WORDS } from './words.js';

const COMPANY = 'Example Cycles';

const current = (yes) => (yes ? html` aria-current="page"` : '');

/** One section of the page. The heading also names the section for screen readers. */
const section = (id, heading, content) => html`<section class="${id}" aria-labelledby="${id}">
      <h2 id="${id}">${heading}</h2>
      ${content}
    </section>`;

/**
 * The page of one service. All services and all languages use this function, so the order of the sections is
 * always the same. The page contains no script.
 */
export function servicePage({ name, language, content }, services) {
  const words = WORDS[language];

  return html`<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${content.title} | ${COMPANY}</title>
  <meta name="description" content="${content.summary}">
  ${Object.keys(WORDS).map((other) => html`<link rel="alternate" hreflang="${other}" href="../${other}/${name}.html">`)}
  <link rel="stylesheet" href="../page.css">
</head>
<body>
  <a class="skip" href="#content">${words.skip}</a>

  <header class="top">
    <p class="company">${COMPANY}</p>
    <nav aria-label="${words.services}">
      <ul>${services.map(
        (service) =>
          html`<li><a href="${service.name}.html"${current(service.name === name)}>${service.content.title}</a></li>`,
      )}</ul>
    </nav>
    <nav aria-label="${words.languages}">
      <ul>${Object.entries(WORDS).map(
        ([other, { language: title }]) =>
          html`<li><a href="../${other}/${name}.html" lang="${other}" hreflang="${other}"${current(other === language)}>${title}</a></li>`,
      )}</ul>
    </nav>
  </header>

  <main id="content" tabindex="-1">
    <div class="intro">
      <h1>${content.title}</h1>
      <p>${content.summary}</p>
      <a class="ask" href="mailto:workshop@example.com">${words.ask}</a>
    </div>
    ${section('approach', words.approach, html`<p>${content.approach}</p>`)}
    ${section('included', words.included, html`<ul>${content.included.map((item) => html`<li>${item}</li>`)}</ul>`)}
    ${section(
      'stages',
      words.stages,
      html`<ol>${content.stages.map(({ title, text }) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}</ol>`,
    )}
    ${section(
      'questions',
      words.questions,
      content.questions.map(
        ({ question, answer }) => html`<details><summary>${question}</summary><p>${answer}</p></details>`,
      ),
    )}
  </main>
</body>
</html>
`.toString();
}
