/** Makes CSS rules for `grid` and the `grid-flow-*` classes. */
const { makeRule } = require('../rule-helpers');

const FLOW_VALUES = {
  'grid-flow-row': 'row',
  'grid-flow-col': 'column',
  'grid-flow-dense': 'dense',
  'grid-flow-row-dense': 'row dense',
  'grid-flow-col-dense': 'column dense',
};

function makeGridFlowRule(className) {
  if (className === 'grid') return makeRule(className, 'display: grid');
  const value = FLOW_VALUES[className];
  return value ? makeRule(className, `grid-auto-flow: ${value}`) : null;
}

module.exports = { makeGridFlowRule };
