/** Small helpers that every utility family uses to build CSS rules. */

function escapeClassName(className) {
  return className.replace(/[^a-zA-Z0-9_-]/g, (ch) => '\\' + ch);
}

function makeRule(className, declaration) {
  return `.${escapeClassName(className)} { ${declaration}; }`;
}

/** Returns the text inside `prefix-[...]` with "_" changed to a space, or null. */
function readBracketValue(className, prefix) {
  const match = className.match(new RegExp(`^${prefix}-\\[(.+?)\\]$`));
  return match ? match[1].replace(/_/g, ' ') : null;
}

/** Returns the text inside `prefix-(...)`, or null. */
function readParenValue(className, prefix) {
  const match = className.match(new RegExp(`^${prefix}-\\((.+?)\\)$`));
  return match ? match[1] : null;
}

/** Returns the first non-null result of the given rule makers. */
function firstRule(className, makers) {
  for (const makeRuleFor of makers) {
    const rule = makeRuleFor(className);
    if (rule) return rule;
  }
  return null;
}

module.exports = { escapeClassName, makeRule, readBracketValue, readParenValue, firstRule };
