/** Makes CSS rules for margin, padding and space classes. */
const { firstRule } = require('../rule-helpers');
const { makeMarginRule, makePaddingRule } = require('./box-spacing');
const { makeSpaceRule } = require('./space-between');

function makeSpacingRule(className) {
  return firstRule(className, [makeMarginRule, makePaddingRule, makeSpaceRule]);
}

module.exports = { makeSpacingRule };
