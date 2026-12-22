/** Finds margin, space and padding classes in any text. */
const { addMatches } = require('./add-words');

const VALUE = '(?:-?\\d+(?:\\.\\d+)?|auto|px|\\([^)]+\\)|\\[[^\\]]+\\])';
const MARGIN_REGEX = new RegExp(`\\b(?:m|mx|my|ms|me|mt|mr|mb|ml)-${VALUE}\\b`, 'g');
const SPACE_REGEX = /\b(?:-?space-[xy]-(?:\d+|px|\([^)]+\)|\[[^\]]+\])|space-[xy]-reverse)\b/g;
const PADDING_REGEX = new RegExp(`\\b(?:p|px|py|ps|pe|pt|pr|pb|pl)-${VALUE}\\b`, 'g');

function extractSpacingClasses(content, classSet) {
  addMatches(content, MARGIN_REGEX, classSet);
  addMatches(content, SPACE_REGEX, classSet);
  addMatches(content, PADDING_REGEX, classSet);
}

module.exports = { extractSpacingClasses };
