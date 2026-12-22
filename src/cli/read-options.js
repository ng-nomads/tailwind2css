/** Reads the folder, output file and glob pattern from the command line. */
const path = require('path');

function buildPattern(targetDir) {
  return path.join(targetDir, '**/*.{html,ts,scss}').replace(/\\/g, '/');
}

function readOptions(argv) {
  const targetDir = argv[2] || 'projects';
  const outputCssFile = argv[3] || './tailwind.css';
  return { targetDir, outputCssFile, pattern: buildPattern(targetDir) };
}

module.exports = { readOptions };
