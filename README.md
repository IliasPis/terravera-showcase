# Terravera

**A website for Dear Green, a plant nursery and landscaping company in Stylida.** It presents six services, photographs of finished gardens and practical articles. I designed and developed it on a customised commercial theme, with a clear content structure and a responsive layout.

<p align="center">
  <img src="docs/images/home.webp" width="100%" alt="Homepage of Dear Green in Greek: a garden with a lawn behind the headline, and four points about the way the company works">
</p>

**[Open the case study on iliaspisanos.com](https://iliaspisanos.com/projects/terravera/)**, with a recording and an interactive preview

[Functions](#functions) · [My contribution](#my-contribution) · [Structure](#structure) · [Code sample in HTML and CSS](#code-sample)

<table>
  <tr><th align="left" scope="row">Role</th><td>Full Stack Developer: design, development, set-up, content structure and responsive experience</td></tr>
  <tr><th align="left" scope="row">Client</th><td>Dear Green, plant nursery and landscaping company in Stylida</td></tr>
  <tr><th align="left" scope="row">Built with</th><td>WordPress, Elementor, PHP, CSS</td></tr>
  <tr><th align="left" scope="row">Status</th><td><b>In development</b>, not open to the public yet</td></tr>
</table>

> [!NOTE]
> This repository is a case study with a separate [code sample in HTML and CSS](code-sample). The source code of the website is not included, because the website is being developed for a client on a commercial theme. The code in `code-sample` was written for this repository, is not part of the website and contains no code from it.

## The project

The company plans, builds and maintains gardens, and also sells plants and garden supplies. A visitor may be looking for only one of these services, so each has its own page, and all pages follow the same structure.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/services.webp" width="100%" alt="Six service cards on a dark green background, each with a photograph, a short text and three points">
      <p><b>Six services.</b> Garden design, landscaping, automatic watering, maintenance, plants and garden supplies, each on its own page.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/one-service.webp" width="100%" alt="The page about automatic watering, with the approach, the six tasks that the service includes and the three stages of the work">
      <p><b>The same structure for every service.</b> The approach, what is included, the stages of the work and frequently asked questions, always in the same order.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/four-steps.webp" width="100%" alt="Four numbered cards joined by arrows: garden design, construction, choice of plants and planting, maintenance">
      <p><b>The process on the homepage.</b> Four steps explain it, from the first meeting to the care of the finished garden.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/articles.webp" width="100%" alt="The page with the articles: a garden behind the title, a search field and the first article">
      <p><b>Articles.</b> Practical advice on planting, watering and garden care.</p>
    </td>
  </tr>
</table>

## Functions

| Function | What it offers | Status |
|---|---|---|
| Service pages | One page for each of the six services, with a list that leads from one to another | Developed |
| Frequently asked questions | Twelve questions in two groups, plant care and the company's services, and further answers on the service pages | Developed |
| Gallery | Photographs of finished gardens from the company's archive | Developed |
| Articles | Seasonal advice for gardens and balconies | Developed |
| Contact | One page with the contact details and a form that also asks for the location of the project | Developed |
| Projects and online shop | Separate pages for the company's projects, and an online shop | In preparation |

<p align="center">
  <img src="docs/images/phone-home.webp" width="24%" alt="Homepage on a phone, with the headline above a garden and a button for the services">
  <img src="docs/images/phone-service.webp" width="24%" alt="The page about automatic watering on a phone">
  <img src="docs/images/phone-questions.webp" width="24%" alt="Frequently asked questions on a phone, beginning with plant care">
  <img src="docs/images/phone-articles.webp" width="24%" alt="The page with the articles on a phone">
</p>

## My contribution

| Part of the project | What I did | Technical implementation |
|---|---|---|
| Website | Designed, developed and configured it | WordPress with Elementor |
| Content structure | Organised the services, the photographs of finished gardens and the articles | One page for each service, with the same four parts in the same order |
| Adaptation of the theme | Adapted the commercial theme Landscop to the company and to Greek | A new typeface and Greek labels |
| Responsive experience | Developed it for computers, tablets and phones | A menu, cards and stages that rearrange themselves on smaller screens |

## Structure

```mermaid
flowchart TD
    home["Homepage<br>services, gardens,<br>four steps"] --> services["Six services"]
    home --> gallery["Gallery"]
    home --> articles["Articles"]
    services --> page
    subgraph page["Every service page"]
        direction LR
        approach["Approach"] --> included["What is included"]
        included --> stages["Stages of the work"]
        stages --> questions["Frequently asked questions"]
    end
    page --> contact["Contact form with the<br>location of the project"]
    home -.-> next["In preparation:<br>projects and shop"]
```

Visitors who compare two services find the same information in the same place. From the questions, the way leads to the contact form, which asks for the location of the project.

## Code sample

[![Code sample](https://github.com/IliasPis/terravera-showcase/actions/workflows/code-sample.yml/badge.svg)](https://github.com/IliasPis/terravera-showcase/actions/workflows/code-sample.yml)

The folder [`code-sample`](code-sample) develops the same principle without a theme and without a page builder: **one structure for every service page**. A small generator checks the texts and writes semantic HTML. The pages belong to an invented bicycle workshop, exist in English and Greek, and contain no JavaScript.

<p align="center">
  <img src="code-sample/docs/wide.webp" width="80%" alt="The page Annual service of an invented bicycle workshop, with the approach, the included items, four stages and three questions">
</p>

| Topic | Code | Tests |
|---|---|---|
| One structure for all services and languages | [`structure.js`](code-sample/src/structure.js) | [`structure.test.js`](code-sample/test/structure.test.js) |
| Semantic HTML from one template | [`page.js`](code-sample/src/page.js), [`html.js`](code-sample/src/html.js) | [`page.test.js`](code-sample/test/page.test.js) |
| Responsive layout, light and dark colours, keyboard and print | [`page.css`](code-sample/src/page.css) | [`page.spec.js`](code-sample/browser/page.spec.js), in Chromium, Firefox and WebKit |

```bash
cd code-sample
npm ci
npm test
npx playwright install
npm run browsers
```

The [documentation of the sample](code-sample/README.md) explains the structure, the decisions and the limits.

## Credits

- **Name, logo and photographs of gardens:** Dear Green
- **Theme:** the commercial theme Landscop, with Elementor. Some of the other pictures are stock images supplied with the theme
- **Pictures on this page:** recorded from the development version, with photographs from the company's archive and sample contact details

Text © 2026 Ilias Pisanos. The website, its name, its logo and its pictures belong to their respective owners. The code sample has [its own licence](code-sample/LICENSE).
