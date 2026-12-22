/** Finds known Tailwind class names in any text with one broad regex. */
const { addMatches } = require('./add-words');

const GRID = 'grid(?:-cols-\\d+|-rows-\\d+|-flow-(?:row|col|dense|row-dense|col-dense))?';
const GRID_PLACEMENT = [
  'col-(?:span-(?:\\d+|full)|start-(?:\\d+|auto)|end-(?:\\d+|auto)|auto)',
  'row-(?:span-(?:\\d+|full)|start-(?:\\d+|auto)|end-(?:\\d+|auto)|auto)',
  'auto-(?:cols|rows)-(?:auto|min|max|fr)',
];
const FLEX = [
  'flex(?:-\\[[^\\]]+\\]|-\\d+(?:\\/\\d+)?|-\\(.+?\\))?',
  'flex-row|flex-col|flex-wrap|flex-nowrap|flex-wrap-reverse',
];
const SIZE = [
  'w-full|h-full|min-w-full|min-h-full',
  'max-w-\\[[^\\]]+\\]|max-h-\\[[^\\]]+\\]|w-\\[[^\\]]+\\]|h-\\[[^\\]]+\\]',
  'bg-\\[[^\\]]+\\]|bg-[a-z]+-[0-9]{1,4}|gap-\\[[^\\]]+\\]|gap-[0-9]+|box-border',
];
const ALIGN = [
  'justify-(?:start|end|center|between|around|evenly|stretch|baseline|normal)',
  'items-(?:start|end|center|baseline|stretch)',
  'self-(?:auto|start|end|center|stretch|baseline)',
  'flex-auto|flex-initial|flex-none',
];

const KNOWN_CLASS_REGEX = new RegExp(
  `\\b(?:${[GRID, ...GRID_PLACEMENT, ...FLEX, ...SIZE, ...ALIGN].join('|')})\\b`,
  'g'
);

function extractKnownClasses(content, classSet) {
  addMatches(content, KNOWN_CLASS_REGEX, classSet);
}

module.exports = { extractKnownClasses };
