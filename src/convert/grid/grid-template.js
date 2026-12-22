/** Makes CSS rules for grid-cols-* and grid-rows-* classes. */
const { makeRule, readBracketValue, readParenValue } = require('../rule-helpers');

const PROPERTIES = { cols: 'grid-template-columns', rows: 'grid-template-rows' };

function makeGridTemplateRule(className, axis) {
  const name = `grid-${axis}`;
  const property = PROPERTIES[axis];
  const count = className.match(new RegExp(`^${name}-(\\d+)$`));
  if (count) return makeRule(className, `${property}: repeat(${count[1]}, minmax(0, 1fr))`);
  if (className === `${name}-none`) return makeRule(className, `${property}: none`);
  if (className === `${name}-subgrid`) return makeRule(className, `${property}: subgrid`);
  const bracket = readBracketValue(className, name);
  if (bracket) return makeRule(className, `${property}: ${bracket}`);
  const paren = readParenValue(className, name);
  return paren ? makeRule(className, `${property}: var(${paren})`) : null;
}

module.exports = { makeGridTemplateRule };
