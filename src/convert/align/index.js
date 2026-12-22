/** Makes CSS rules for justify-*, items-* and self-* classes. */
const { makeRule } = require('../rule-helpers');

const DECLARATIONS = {
  'justify-start': 'justify-content: flex-start',
  'justify-end': 'justify-content: flex-end',
  'justify-center': 'justify-content: center',
  'justify-between': 'justify-content: space-between',
  'justify-around': 'justify-content: space-around',
  'justify-evenly': 'justify-content: space-evenly',
  'justify-stretch': 'justify-content: stretch',
  'justify-baseline': 'justify-content: baseline',
  'justify-normal': 'justify-content: normal',
  'items-start': 'align-items: flex-start',
  'items-end': 'align-items: flex-end',
  'items-center': 'align-items: center',
  'items-baseline': 'align-items: baseline',
  'items-stretch': 'align-items: stretch',
  'self-auto': 'align-self: auto',
  'self-start': 'align-self: flex-start',
  'self-end': 'align-self: flex-end',
  'self-center': 'align-self: center',
  'self-stretch': 'align-self: stretch',
  'self-baseline': 'align-self: baseline',
};

function makeAlignRule(className) {
  const declaration = Object.prototype.hasOwnProperty.call(DECLARATIONS, className)
    ? DECLARATIONS[className]
    : null;
  return declaration ? makeRule(className, declaration) : null;
}

module.exports = { makeAlignRule };
