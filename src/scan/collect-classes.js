/** Reads every file and collects the unique class names it finds. */
const fs = require('fs');
const path = require('path');
const { extractClassAttributes } = require('./extract-class-attributes');
const { extractKnownClasses } = require('./extract-known-classes');
const { extractSpacingClasses } = require('./extract-spacing-classes');
const { extractApplyClasses } = require('./extract-apply-classes');

function scanFile(file, classSet) {
  try {
    const content = fs.readFileSync(file, 'utf8');
    extractClassAttributes(content, classSet);
    extractKnownClasses(content, classSet);
    extractSpacingClasses(content, classSet);
    if (path.extname(file) === '.scss') extractApplyClasses(content, classSet);
  } catch (error) {
    console.error('Error reading file:', file, error);
  }
}

function collectClasses(files) {
  const classSet = new Set();
  files.forEach((file) => scanFile(file, classSet));
  return classSet;
}

module.exports = { collectClasses };
