/** Makes CSS rules for width, height, background and gap classes. */
const { makeRule, readBracketValue, firstRule } = require('../rule-helpers');

const FIXED_DECLARATIONS = {
  'box-border': 'box-sizing: border-box',
  'w-full': 'width: 100%',
  'h-full': 'height: 100%',
  'min-w-full': 'min-width: 100%',
  'min-h-full': 'min-height: 100%',
  'bg-red-500': 'background-color: #f56565',
  'bg-blue-500': 'background-color: #4299e1',
  'bg-green-500': 'background-color: #48bb78',
  'bg-yellow-500': 'background-color: #ecc94b',
  'gap-0': 'gap: 0px',
  'gap-1': 'gap: 0.25rem',
  'gap-2': 'gap: 0.5rem',
  'gap-3': 'gap: 0.75rem',
  'gap-4': 'gap: 1rem',
  'gap-5': 'gap: 1.25rem',
  'gap-6': 'gap: 1.5rem',
  'gap-7': 'gap: 1.75rem',
  'gap-8': 'gap: 2rem',
  'gap-9': 'gap: 2.25rem',
  'gap-10': 'gap: 2.5rem',
};

const BRACKET_PROPERTIES = {
  w: 'width', h: 'height', 'max-w': 'max-width', 'max-h': 'max-height',
  bg: 'background-color', gap: 'gap',
};

function makeFixedRule(className) {
  const has = Object.prototype.hasOwnProperty.call(FIXED_DECLARATIONS, className);
  return has ? makeRule(className, FIXED_DECLARATIONS[className]) : null;
}

function makeBracketRule(className) {
  for (const [prefix, property] of Object.entries(BRACKET_PROPERTIES)) {
    const value = readBracketValue(className, prefix);
    if (value) return makeRule(className, `${property}: ${value}`);
  }
  return null;
}

function makeSizeRule(className) {
  return firstRule(className, [makeFixedRule, makeBracketRule]);
}

module.exports = { makeSizeRule };
