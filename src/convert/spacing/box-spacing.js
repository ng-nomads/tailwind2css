/** Makes CSS rules for margin and padding classes such as `mt-2` or `-px-4`. */
const { makeRule, readBracketValue, readParenValue, firstRule } = require('../rule-helpers');
const tables = require('./spacing-tables');

function makeNumberRule(className, prefix, property, fixedValues) {
  const match = className.match(new RegExp(`^(-?)${prefix}-(\\d+(?:\\.\\d+)?)$`));
  if (!match) return null;
  const [, sign, number] = match;
  if (!Object.prototype.hasOwnProperty.call(fixedValues, number)) {
    return makeRule(className, `${property}: calc(var(--spacing) * ${sign}${number})`);
  }
  const value = fixedValues[number];
  return makeRule(className, `${property}: ${sign === '-' ? '-' + value : value}`);
}

function makeKeywordRule(className, prefix, property) {
  if (className === `${prefix}-auto`) return makeRule(className, `${property}: auto`);
  if (className === `${prefix}-px`) return makeRule(className, `${property}: 1px`);
  if (className === `-${prefix}-px`) return makeRule(className, `${property}: -1px`);
  return null;
}

function makeCustomValueRule(className, prefix, property) {
  const paren = readParenValue(className, prefix);
  if (paren) return makeRule(className, `${property}: var(${paren})`);
  const bracket = readBracketValue(className, prefix);
  return bracket ? makeRule(className, `${property}: ${bracket}`) : null;
}

function makeBoxSpacingRule(className, prefix, property, fixedValues) {
  return firstRule(className, [
    (name) => makeNumberRule(name, prefix, property, fixedValues),
    (name) => makeKeywordRule(name, prefix, property),
    (name) => makeCustomValueRule(name, prefix, property),
  ]);
}

function makePrefixedRule(className, properties, fixedValues) {
  for (const [prefix, property] of Object.entries(properties)) {
    if (!className.startsWith(prefix + '-') && !className.startsWith('-' + prefix + '-')) continue;
    const rule = makeBoxSpacingRule(className, prefix, property, fixedValues);
    if (rule) return rule;
  }
  return null;
}

function makeMarginRule(className) {
  return makePrefixedRule(className, tables.MARGIN_PROPERTIES, tables.MARGIN_VALUES);
}

function makePaddingRule(className) {
  return makePrefixedRule(className, tables.PADDING_PROPERTIES, tables.PADDING_VALUES);
}

module.exports = { makeMarginRule, makePaddingRule };
