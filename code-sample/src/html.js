const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

class Markup {
  #text;

  constructor(text) {
    this.#text = text;
  }

  toString() {
    return this.#text;
  }
}

function render(value) {
  if (value instanceof Markup) return value.toString();
  if (Array.isArray(value)) return value.map(render).join('');
  if (typeof value !== 'string' && typeof value !== 'number') {
    throw new TypeError(`A page cannot contain a value of the type "${typeof value}"`);
  }

  return String(value).replace(/[&<>"']/g, (character) => ENTITIES[character]);
}

/**
 * Builds markup from a template. Every value is escaped, unless it was built by this function itself. A missing
 * value stops the build, so the word "undefined" never reaches a page.
 */
export function html(parts, ...values) {
  return new Markup(String.raw({ raw: parts }, ...values.map(render)));
}
