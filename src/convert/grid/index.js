/** Makes CSS rules for grid classes. */
const { firstRule } = require('../rule-helpers');
const { makeGridTemplateRule } = require('./grid-template');
const { makeGridPlacementRule } = require('./grid-placement');
const { makeGridAutoRule } = require('./grid-auto');
const { makeGridFlowRule } = require('./grid-flow');

const makers = [
  makeGridFlowRule,
  (name) => makeGridTemplateRule(name, 'cols'),
  (name) => makeGridTemplateRule(name, 'rows'),
  (name) => makeGridPlacementRule(name, 'col'),
  (name) => makeGridPlacementRule(name, 'row'),
  (name) => makeGridAutoRule(name, 'cols'),
  (name) => makeGridAutoRule(name, 'rows'),
];

function makeGridRule(className) {
  return firstRule(className, makers);
}

module.exports = { makeGridRule };
