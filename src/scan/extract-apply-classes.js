/** Reads class names from SCSS @apply rules. */
const { addWords } = require('./add-words');

function extractApplyClasses(content, classSet) {
  for (const match of content.matchAll(/@apply\s+([^;]+);/g)) {
    addWords(match[1].trim(), classSet);
  }
}

module.exports = { extractApplyClasses };
