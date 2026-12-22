# @ng-nomads/tailwind2css

[![npm version](https://img.shields.io/npm/v/@ng-nomads/tailwind2css.svg)](https://www.npmjs.com/package/@ng-nomads/tailwind2css)

Command-line tool that finds the Tailwind classes in your project and writes plain CSS rules for them. Use it to move away from Tailwind or to get a static CSS file.

Site: https://tailwind2css.ngnomads.dev/

## Quick start

```bash
npx @ng-nomads/tailwind2css <folder> <output.css>
```

For example:

```bash
npx @ng-nomads/tailwind2css src ./tailwind.css
```

The tool reads every `.html`, `.ts` and `.scss` file in the folder and its sub-folders. It collects the Tailwind classes. Then it writes one CSS file with a rule for each class.

## Example

Input, `src/a.html`:

```html
<div class="flex flex-row justify-between items-center gap-4"><span class="flex-1">Hi</span></div>
```

Output, `out.css`:

```css
:root { --spacing: 1px; }

.flex { display: flex; }

.flex-row { flex-direction: row; }

.justify-between { justify-content: space-between; }

.items-center { align-items: center; }

.gap-4 { gap: 1rem; }

.flex-1 { flex: 1; }
```

## Common tasks

Create one CSS file for a whole Angular workspace:

```bash
npx @ng-nomads/tailwind2css projects ./styles.css
```

Convert one app only:

```bash
npx @ng-nomads/tailwind2css src/app ./src/app-tailwind.css
```

Use the classes from `@apply` in SCSS: no extra step. The tool reads `@apply` lines in `.scss` files.

Use the classes from `[ngClass]` and `ng-class`: no extra step. The tool reads string values inside them.

Check the result: the tool prints how many classes it found and how many CSS rules it wrote. If the two numbers differ, the tool skipped some classes because it does not support them.

## Options

The tool has two positional arguments. It has no flags.

| Argument | Default | Description |
| --- | --- | --- |
| `<folder>` | `projects` | Folder to scan. The tool scans `.html`, `.ts` and `.scss` files in all sub-folders. |
| `<output.css>` | `./tailwind.css` | CSS file to write. The tool overwrites it if it exists. |

If you give no arguments, the tool scans `projects` and writes `./tailwind.css`.

## Supported utilities

- Grid: `grid`, `grid-cols-*`, `grid-rows-*`, `col-span-*`, `col-start-*`, `col-end-*`, `row-span-*`, `row-start-*`, `row-end-*`, `grid-flow-*`, `auto-cols-*`, `auto-rows-*`
- Flex: `flex`, `flex-row`, `flex-col`, `flex-wrap`, `flex-auto`, `flex-initial`, `flex-none`, `flex-1`, `flex-2`, `justify-*`, `items-*`, `self-*`
- Spacing: `gap-*`, `gap-x-*`, `gap-y-*`, `p-*`, `px-*`, `py-*`, `pt-*`, `pr-*`, `pb-*`, `pl-*`, `m-*`, `mx-*`, `my-*`, `mt-*`, `mr-*`, `mb-*`, `ml-*`

## What it does not do

- It does not support every Tailwind class. It skips classes it does not know.
- It does not support variants such as `md:` or `hover:`. The tool can write the plain rule (for example `.flex`) and ignore the variant. Check these classes by hand.
- It does not change your source files. It only writes the CSS file.

## Requirements

- Node.js 20 or later.

## License

MIT

Contributing: see the [GitHub repo](https://github.com/ng-nomads/tailwind2css).
