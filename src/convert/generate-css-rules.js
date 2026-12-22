/** Makes the CSS rules for a set of class names and keeps the set order. */
const { generateCssForClass } = require('./generate-css-for-class');

function generateCssRules(classSet) {
  const cssRules = [];
  classSet.forEach((className) => {
    const rule = generateCssForClass(className);
    if (rule) cssRules.push(rule);
  });
  return cssRules;
}

module.exports = { generateCssRules };
