/** Makes CSS rules for space-x-* and space-y-* classes. */
const { escapeClassName, readBracketValue, readParenValue } = require('../rule-helpers');

const EDGES = {
  x: ['margin-inline-start', 'margin-inline-end'],
  y: ['margin-block-start', 'margin-block-end'],
};

function readAmount(className, axis) {
  const name = `space-${axis}`;
  const number = className.match(new RegExp(`^${name}-(\\d+)$`));
  if (number) return `var(--spacing) * ${number[1]}`;
  if (className === `${name}-px`) return '1px';
  const paren = readParenValue(className, name);
  if (paren) return `var(${paren})`;
  return readBracketValue(className, name);
}

function buildSpaceRule(className, axis, amount) {
  const [startProp, endProp] = EDGES[axis];
  const reverse = `--tw-space-${axis}-reverse`;
  const selector = escapeClassName(className);
  return `.${selector} {\n  ${reverse}: 0;\n}\n.${selector} > :not(:last-child) {\n`
    + `  ${startProp}: calc(${amount} * var(${reverse}));\n`
    + `  ${endProp}: calc(${amount} * calc(1 - var(${reverse})));\n}`;
}

function makeSpaceRule(className) {
  for (const axis of ['x', 'y']) {
    if (className === `space-${axis}-reverse`) return `.${className} { --tw-space-${axis}-reverse: 1; }`;
    if (!className.startsWith(`space-${axis}-`)) continue;
    const amount = readAmount(className, axis);
    if (amount) return buildSpaceRule(className, axis, amount);
  }
  return null;
}

module.exports = { makeSpaceRule };
