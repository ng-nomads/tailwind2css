/** Makes CSS rules for auto-cols-* and auto-rows-* classes. */
const { makeRule, readBracketValue, readParenValue } = require('../rule-helpers');

const PROPERTIES = { cols: 'grid-auto-columns', rows: 'grid-auto-rows' };
const KEYWORDS = { auto: 'auto', min: 'min-content', max: 'max-content', fr: 'minmax(0, 1fr)' };

function makeGridAutoRule(className, axis) {
  const name = `auto-${axis}`;
  const property = PROPERTIES[axis];
  for (const [keyword, value] of Object.entries(KEYWORDS)) {
    if (className === `${name}-${keyword}`) return makeRule(className, `${property}: ${value}`);
  }
  const bracket = readBracketValue(className, name);
  if (bracket) return makeRule(className, `${property}: ${bracket}`);
  const paren = readParenValue(className, name);
  return paren ? makeRule(className, `${property}: var(${paren})`) : null;
}

module.exports = { makeGridAutoRule };
