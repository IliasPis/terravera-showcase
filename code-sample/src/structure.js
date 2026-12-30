/**
 * The structure that every service page shares.
 *
 * A rule is a function that receives a value and its place in the file, and returns a list of problems. All
 * problems are collected, so an editor sees them together instead of one after the other.
 */
const text = (value, place) => {
  if (typeof value !== 'string' || value.trim() === '') return [`${place} must be a text`];

  return value === value.trim() ? [] : [`${place} begins or ends with a space`];
};

const list = (least, most, rule) => (value, place) => {
  if (!Array.isArray(value)) return [`${place} must be a list`];
  if (value.length < least || value.length > most) {
    return [`${place} needs ${least} to ${most} entries and has ${value.length}`];
  }

  return value.flatMap((entry, index) => rule(entry, `${place} ${index + 1}`));
};

const record = (rules) => (value, place) => {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    return [`${place || 'the file'} must be a record`];

  const at = (key) => (place === '' ? key : `${place}, ${key}`);
  const missingOrWrong = Object.entries(rules).flatMap(([key, rule]) =>
    Object.hasOwn(value, key) ? rule(value[key], at(key)) : [`${at(key)} is missing`],
  );
  const unknown = Object.keys(value)
    .filter((key) => !Object.hasOwn(rules, key))
    .map((key) => `${at(key)} is not part of the structure`);

  return [...missingOrWrong, ...unknown];
};

const service = record({
  title: text,
  summary: text,
  approach: text,
  included: list(3, 8, text),
  stages: list(3, 5, record({ title: text, text })),
  questions: list(2, 8, record({ question: text, answer: text })),
});

/**
 * Checks all files together. A service that exists in one language must exist in every other one, because the
 * language switch leads from each page to the same page.
 */
export function findProblems(files, languages) {
  const problems = files.flatMap(({ language, name, content }) =>
    service(content, '').map((problem) => `${language}/${name}: ${problem}`),
  );
  const names = new Set(files.map(({ name }) => name));

  for (const name of names) {
    for (const language of languages) {
      if (!files.some((file) => file.name === name && file.language === language)) {
        problems.push(`${language}/${name}: the translation is missing`);
      }
    }
  }

  return problems;
}
