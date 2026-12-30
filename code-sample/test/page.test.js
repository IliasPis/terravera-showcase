import assert from 'node:assert/strict';
import { test } from 'node:test';
import { html } from '../src/html.js';
import { servicePage } from '../src/page.js';
import { WORDS } from '../src/words.js';

const service = (language, name = 'tyre-repair') => ({
  language,
  name,
  content: {
    title: 'Tyres & <tubes>',
    summary: 'The word "today" is no promise.',
    approach: 'We look for the cause first.',
    included: ['Inner tube', 'Tyre check', 'Pressure'],
    stages: [{ title: 'Search', text: 'We find the hole.' }],
    questions: [{ question: 'Can I wait?', answer: 'Yes.' }],
  },
});

test('escapes every value, also inside an attribute', () => {
  const page = servicePage(service('en'), [service('en')]);

  assert.ok(page.includes('<h1>Tyres &amp; &lt;tubes&gt;</h1>'));
  assert.ok(page.includes('content="The word &quot;today&quot; is no promise."'));
  assert.ok(!page.includes('<tubes>'));
});

test('keeps the markup of a template, and escapes everything else in a list', () => {
  const items = ['a', '<b>'].map((item) => html`<li>${item}</li>`);

  assert.equal(html`<ul>${items}</ul>`.toString(), '<ul><li>a</li><li>&lt;b&gt;</li></ul>');
  assert.equal(html`<p>${['<b>', '&']}</p>`.toString(), '<p>&lt;b&gt;&amp;</p>');
});

test('stops at a missing value', () => {
  assert.throws(() => html`<p>${undefined}</p>`, /cannot contain a value of the type "undefined"/);
});

test('every page has the same sections in the same order', () => {
  for (const language of Object.keys(WORDS)) {
    const page = servicePage(service(language), [service(language)]);
    const sections = [...page.matchAll(/<section class="(\w+)"/g)].map(([, name]) => name);

    assert.deepEqual(sections, ['approach', 'included', 'stages', 'questions']);
  }
});

test('all languages have the same words of the interface', () => {
  const [first, ...others] = Object.values(WORDS).map((words) => Object.keys(words).sort());

  for (const other of others) assert.deepEqual(other, first);
});

test('only the open page is marked in the navigation', () => {
  const services = [service('en'), service('en', 'wheel-building')];
  const page = servicePage(services[0], services);

  assert.ok(page.includes('<a href="tyre-repair.html" aria-current="page">'));
  assert.ok(page.includes('<a href="wheel-building.html">'));
});

test('a page contains no script', () => {
  assert.ok(!servicePage(service('en'), [service('en')]).includes('<script'));
});
