/** Makes CSS rules for flex, flex-wrap and flex-direction classes. */
const { makeRule, readBracketValue } = require('../rule-helpers');

const FIXED_DECLARATIONS = {
  flex: 'display: flex',
  'flex-auto': 'flex: 1 1 auto',
  'flex-initial': 'flex: 0 1 auto',
  'flex-none': 'flex: none',
  'flex-wrap': 'flex-wrap: wrap',
  'flex-nowrap': 'flex-wrap: nowrap',
  'flex-wrap-reverse': 'flex-wrap: wrap-reverse',
  'flex-row': 'flex-direction: row',
  'flex-col': 'flex-direction: column',
};

function makeFlexValueRule(className) {
  const grow = className.match(/^flex-(\d+)$/);
  if (grow) return makeRule(className, `flex: ${grow[1]}`);
  const fraction = className.match(/^flex-(\d+\/\d+)$/);
  if (fraction) return makeRule(className, `flex: calc(${fraction[1]} * 100%)`);
  const variable = className.match(/^flex-\((.+)\)$/);
  if (variable) return makeRule(className, `flex: var(${variable[1]})`);
  const bracket = readBracketValue(className, 'flex');
  return bracket ? makeRule(className, `flex: ${bracket}`) : null;
}

function makeFlexRule(className) {
  const declaration = FIXED_DECLARATIONS[className];
  if (declaration) return makeRule(className, declaration);
  return makeFlexValueRule(className);
}

module.exports = { makeFlexRule };
