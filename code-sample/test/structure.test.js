import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findProblems } from '../src/structure.js';

const service = (changes = {}) => ({
  title: 'Tyre repair',
  summary: 'Repaired while you wait.',
  approach: 'We look for the cause first.',
  included: ['Inner tube', 'Tyre check', 'Pressure'],
  stages: [
    { title: 'Search', text: 'We find the hole.' },
    { title: 'Repair', text: 'We close it.' },
    { title: 'Check', text: 'We test the pressure.' },
  ],
  questions: [
    { question: 'Can I wait?', answer: 'Yes.' },
    { question: 'Do you repair every tyre?', answer: 'No.' },
  ],
  ...changes,
});
const file = (content, language = 'en') => ({ language, name: 'tyre-repair', content });

test('a complete service has no problems', () => {
  assert.deepEqual(findProblems([file(service())], ['en']), []);
});

for (const [name, changes, problem] of [
  ['a text in place of a list', { stages: 'Search' }, 'stages must be a list'],
  ['an empty text', { summary: '  ' }, 'summary must be a text'],
  ['a space at the end', { title: 'Tyre repair ' }, 'title begins or ends with a space'],
  ['a number in place of a text', { approach: 7 }, 'approach must be a text'],
  ['too few entries', { included: ['Inner tube'] }, 'included needs 3 to 8 entries and has 1'],
  ['too many entries', { included: Array(9).fill('Bell') }, 'included needs 3 to 8 entries and has 9'],
  ['a part that nobody expects', { price: '15' }, 'price is not part of the structure'],
  ['a part with the name of a built-in function', { valueOf: '15' }, 'valueOf is not part of the structure'],
]) {
  test(`finds ${name}`, () => {
    assert.deepEqual(findProblems([file(service(changes))], ['en']), [`en/tyre-repair: ${problem}`]);
  });
}

test('names the entry and the part that is wrong', () => {
  const [first, second, third] = service().stages;
  const stages = [first, { title: second.title }, third];

  assert.deepEqual(findProblems([file(service({ stages }))], ['en']), [
    'en/tyre-repair: stages 2, text is missing',
  ]);
});

test('reports all problems together', () => {
  const problems = findProblems([file({ title: 'Tyre repair' }), file(null, 'el')], ['en', 'el']);

  assert.equal(problems.length, 6);
  assert.equal(problems.at(-1), 'el/tyre-repair: the file must be a record');
});

test('finds a service that is not translated', () => {
  assert.deepEqual(findProblems([file(service())], ['en', 'el']), [
    'el/tyre-repair: the translation is missing',
  ]);
});
