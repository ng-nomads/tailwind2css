/** Runs the full flow: find files, collect classes, make CSS, write the file. */
const { readOptions } = require('./read-options');
const { findSourceFiles } = require('../scan/find-source-files');
const { collectClasses } = require('../scan/collect-classes');
const { generateCssRules } = require('../convert/generate-css-rules');
const { writeCssFile } = require('../write/write-css-file');

function runCli() {
  const { pattern, outputCssFile } = readOptions(process.argv);
  console.log(`Scanning pattern: ${pattern}`);
  const files = findSourceFiles(pattern);
  console.log(`Found ${files.length} files to process`);
  const classSet = collectClasses(files);
  console.log(`Extracted ${classSet.size} unique classes`);
  const cssRules = generateCssRules(classSet);
  console.log(`Generated ${cssRules.length} CSS rules`);
  writeCssFile(outputCssFile, cssRules);
  console.log(`CSS file generated: ${outputCssFile}`);
}

module.exports = { runCli };
