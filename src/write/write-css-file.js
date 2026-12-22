/** Writes the CSS rules to a file, after a :root rule that sets --spacing. */
const fs = require('fs');

const ROOT_RULE = ':root { --spacing: 1px; }';

function writeCssFile(outputCssFile, cssRules) {
  const outputCss = ROOT_RULE + '\n\n' + cssRules.join('\n\n');
  fs.writeFileSync(outputCssFile, outputCss, 'utf8');
}

module.exports = { writeCssFile };
