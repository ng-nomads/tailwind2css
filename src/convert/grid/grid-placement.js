/** Makes CSS rules for col-* and row-* classes (span, start, end, shorthand). */
const { makeRule, readBracketValue, readParenValue, firstRule } = require('../rule-helpers');

const PROPERTIES = { col: 'grid-column', row: 'grid-row' };

function makeSpanRule(className, name, property) {
  const count = className.match(new RegExp(`^${name}-span-(\\d+)$`));
  if (count) return makeRule(className, `${property}: span ${count[1]} / span ${count[1]}`);
  if (className === `${name}-span-full`) return makeRule(className, `${property}: 1 / -1`);
  const bracket = readBracketValue(className, `${name}-span`);
  return bracket ? makeRule(className, `${property}: span ${bracket} / span ${bracket}`) : null;
}

function makeEdgeRule(className, name, property, edge) {
  const prefix = `${name}-${edge}`;
  const number = className.match(new RegExp(`^${prefix}-(\\d+)$`));
  if (number) return makeRule(className, `${property}-${edge}: ${number[1]}`);
  const negative = className.match(new RegExp(`^-${prefix}-(\\d+)$`));
  if (negative) return makeRule(className, `${property}-${edge}: -${negative[1]}`);
  if (className === `${prefix}-auto`) return makeRule(className, `${property}-${edge}: auto`);
  const bracket = readBracketValue(className, prefix);
  return bracket ? makeRule(className, `${property}-${edge}: ${bracket}`) : null;
}

function makeShorthandRule(className, name, property) {
  if (className === `${name}-auto`) return makeRule(className, `${property}: auto`);
  const number = className.match(new RegExp(`^${name}-(\\d+)$`));
  if (number) return makeRule(className, `${property}: ${number[1]}`);
  const negative = className.match(new RegExp(`^-${name}-(\\d+)$`));
  if (negative) return makeRule(className, `${property}: -${negative[1]}`);
  const bracket = readBracketValue(className, name);
  if (bracket) return makeRule(className, `${property}: ${bracket}`);
  const paren = readParenValue(className, name);
  return paren ? makeRule(className, `${property}: var(${paren})`) : null;
}

function makeGridPlacementRule(className, name) {
  const property = PROPERTIES[name];
  return firstRule(className, [
    (value) => makeSpanRule(value, name, property),
    (value) => makeEdgeRule(value, name, property, 'start'),
    (value) => makeEdgeRule(value, name, property, 'end'),
    (value) => makeShorthandRule(value, name, property),
  ]);
}

module.exports = { makeGridPlacementRule };
