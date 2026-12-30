# Code sample: service pages from one structure

HTML, CSS and a small generator for the pages of a company with several services. **Every service has the same sections in the same order, in every language, and a page is written only when its content is complete.** The pages contain no JavaScript and are tested in Chromium, Firefox and WebKit.

<p align="center">
  <img src="docs/wide.webp" width="50%" alt="The page Annual service of an invented bicycle workshop: approach, six included items, four numbered stages and three questions">
  <img src="docs/phone.webp" width="24%" alt="The same page in Greek on a phone, in dark colours, with the button for a quote at the bottom of the window">
  <img src="docs/phone-answers.webp" width="24%" alt="Further down on the phone: the last two stages and the first question with its answer open">
</p>

> [!NOTE]
> This code was written for this repository in December 2026. It is not part of the Terravera website and contains no code from it. The bicycle workshop, its services and its texts are invented.

## What it shows

| Topic | Code | Tests |
|---|---|---|
| One structure for all services, with clear messages for the person who writes the texts | [`structure.js`](src/structure.js) | [`structure.test.js`](test/structure.test.js) |
| Semantic HTML from one template that escapes every value | [`page.js`](src/page.js), [`html.js`](src/html.js) | [`page.test.js`](test/page.test.js) |
| One layout from 320 to 1280 pixels, light and dark, on the screen and on paper | [`page.css`](src/page.css) | [`page.spec.js`](browser/page.spec.js) |

## How it works

```mermaid
flowchart TD
    content["Texts of the services<br>one file for each language"] --> check{"Is every part there,<br>in every language?"}
    check -->|no| list["A list of all problems,<br>and no page is written"]
    check -->|yes| template["One template"]
    template --> pages["One page for each service<br>and each language"]
    pages --> tests["Tests in three browsers"]
```

If a text is missing, the build names the file, the entry and the part:

```text
No page was written. Problems: 2

el/annual-service: stages 2, text is missing
el/wheel-building: the translation is missing
```

## Decisions

- **The layout follows the space.** The columns are formed by the available width, so the style sheet needs only one breakpoint, for the button on a phone.
- **The button on a phone never hides the focus.** It stays at the bottom of the window. The browser keeps this area free when a person moves with the keyboard, and a test places every question behind the button to check this.
- **The browser does the work.** Questions open with the element `details`, so they work with the keyboard and without JavaScript. An answer opens smoothly only if the visitor accepts motion.
- **Two languages, one layout.** Greek words are often longer than English ones. Words are hyphenated only from twelve letters, and a test doubles the size of the text on the narrowest phone.
- **Paper has no buttons.** When the page is printed, all answers are visible and the navigation is not.
- **Limits.** The automatic accessibility check finds only a part of the possible errors. It does not replace a test with a screen reader and with real visitors.

## Run it

```bash
cd code-sample
npm ci
npm test
npm run validate
npx playwright install
npm run browsers
```

You need Node.js 24.8 or newer. `npm run build` writes the pages into the folder `dist`, where you can open them without a server. `npm run validate` checks the HTML, and `npm run browsers` runs 34 tests in each of the three browsers.

## Licence

Copyright © 2026 Ilias Pisanos. The code is published so that it can be read and tried. See [LICENSE](LICENSE) for what that includes.
