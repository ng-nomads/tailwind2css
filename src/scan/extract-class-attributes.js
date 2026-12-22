/** Reads class names from class, ng-class and [ngClass] attributes. */
const { addWords } = require('./add-words');

const ATTRIBUTE_REGEX = /(?:class|ng-class|\[ngClass\])\s*=\s*(?:"([^"]+)"|'([^']+)')/g;

function isObjectOrArray(value) {
  const text = value.trim();
  return text.startsWith('{') || text.startsWith('[');
}

function addQuotedStrings(value, classSet) {
  for (const literal of value.matchAll(/["']([^"']+)["']/g)) {
    addWords(literal[1], classSet);
  }
}

function extractClassAttributes(content, classSet) {
  for (const match of content.matchAll(ATTRIBUTE_REGEX)) {
    const value = match[1] || match[2];
    if (isObjectOrArray(value)) addQuotedStrings(value, classSet);
    else addWords(value, classSet);
  }
}

module.exports = { extractClassAttributes };
