/** Finds the HTML, TS and SCSS files that match a glob pattern. */
const { sync: globSync } = require('glob');

function findSourceFiles(pattern) {
  return globSync(pattern, { windowsPathsNoEscape: true });
}

module.exports = { findSourceFiles };
