/** Adds each word of a text to a class set. */
function addWords(text, classSet) {
  text.split(/\s+/).forEach((word) => {
    if (word.trim()) classSet.add(word.trim());
  });
}

/** Adds the first match of every regex hit to a class set. */
function addMatches(content, regex, classSet) {
  for (const match of content.matchAll(regex)) {
    classSet.add(match[0]);
  }
}

module.exports = { addWords, addMatches };
