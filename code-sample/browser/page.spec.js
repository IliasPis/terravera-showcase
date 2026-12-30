import { readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const dist = new URL('../dist/', import.meta.url);
const pages = ['en', 'el'].flatMap((language) =>
  readdirSync(new URL(`${language}/`, dist)).map((file) => `${language}/${file}`),
);
const open = (page, path) => page.goto(new URL(path, dist).href);

/** Everything that sticks out of the window at the side, including single words that are too long. */
const wider = (page) =>
  page.evaluate(() => {
    const range = document.createRange();

    return [...document.querySelectorAll('body *')]
      .filter((element) => {
        range.selectNodeContents(element);
        const { left, right } = range.getBoundingClientRect();

        return left < -1 || right > document.documentElement.clientWidth + 1;
      })
      .map((element) => `${element.tagName} "${element.textContent.trim().slice(0, 40)}"`);
  });

for (const path of pages) {
  test.describe(path, () => {
    for (const width of [320, 390, 768, 1280]) {
      test(`fits into ${width} pixels`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await open(page, path);

        expect(await wider(page)).toEqual([]);
      });
    }

    test('fits when the visitor doubles the size of the text', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await open(page, path);
      await page.addStyleTag({ content: 'html { font-size: 200% }' });

      expect(await wider(page)).toEqual([]);
    });

    for (const colorScheme of ['light', 'dark']) {
      test(`has no accessibility errors in the ${colorScheme} colours`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.setViewportSize({ width: 390, height: 800 });
        await open(page, path);

        for (const question of await page.locator('summary').all()) await question.click();

        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze();

        expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`)).toEqual([]);
      });
    }
  });
}

test('the button on a phone never covers the question that has the keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 560 });
  await open(page, 'el/annual-service.html');

  const distance = (question) =>
    question.evaluate(
      (element) =>
        document.querySelector('.ask').getBoundingClientRect().top - element.getBoundingClientRect().bottom,
    );

  for (const question of await page.locator('summary').all()) {
    // The question is first placed exactly behind the button.
    await question.evaluate((element) => {
      const button = document.querySelector('.ask').getBoundingClientRect();
      scrollBy({ top: element.getBoundingClientRect().top - button.top, behavior: 'instant' });
    });
    expect(await distance(question)).toBeLessThan(0);

    await question.focus();
    expect(await distance(question)).toBeGreaterThanOrEqual(0);
  }
});

test('the first stop of the keyboard leads past the navigation', async ({ page, browserName }) => {
  await open(page, 'en/annual-service.html');
  // Safari reaches links with Option and Tab, unless the user has chosen otherwise.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');

  await expect(page.locator('.skip')).toBeFocused();
  await expect(page.locator('.skip')).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the language switch stays on the same service', async ({ page }) => {
  await open(page, 'en/wheel-building.html');
  await page.getByRole('link', { name: 'Ελληνικά' }).click();

  await expect(page).toHaveURL(/el\/wheel-building\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Κατασκευή τροχών');
});

test('the four stages stand side by side when there is space, and one below the other on a phone', async ({
  page,
}) => {
  await open(page, 'en/annual-service.html');

  const rows = async (width) => {
    await page.setViewportSize({ width, height: 800 });
    const tops = await page.locator('.stages li').evaluateAll((items) => items.map((item) => item.offsetTop));

    return new Set(tops).size;
  };

  expect(await rows(1280)).toBe(1);
  expect(await rows(390)).toBe(4);
});

test('all answers are printed, although they are closed on the screen', async ({ page }) => {
  await open(page, 'en/annual-service.html');
  const answer = page.getByText('One working day, unless a part has to be ordered.');

  await expect(answer).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(answer).toBeVisible();
  await expect(page.locator('.ask')).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('an answer opens', async ({ page }) => {
    await open(page, 'en/annual-service.html');
    await page.getByText('How long does it take?').click();

    await expect(page.getByText('One working day, unless a part has to be ordered.')).toBeVisible();
  });
});
