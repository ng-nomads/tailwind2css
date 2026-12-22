/** Makes the CSS rule for one Tailwind class, or null when the class is unknown. */
const { firstRule } = require('./rule-helpers');
const { makeGridRule } = require('./grid');
const { makeFlexRule } = require('./flex');
const { makeSpacingRule } = require('./spacing');
const { makeAlignRule } = require('./align');
const { makeSizeRule } = require('./size');

function generateCssForClass(className) {
  return firstRule(className, [makeGridRule, makeFlexRule, makeSpacingRule, makeAlignRule, makeSizeRule]);
}

module.exports = { generateCssForClass };
