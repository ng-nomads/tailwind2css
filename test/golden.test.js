/** Runs the CLI on every case in test/golden and compares output to the saved golden files. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const goldenDir = path.join(__dirname, 'golden');
const binFile = path.join(__dirname, '..', 'src', 'tailwind2css.js');

function readCase(root, name) {
  return JSON.parse(fs.readFileSync(path.join(root, name, 'case.json'), 'utf8'));
}

function copyFixtures() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tw2css-'));
  fs.cpSync(goldenDir, root, { recursive: true });
  return root;
}

function runCli(root, name) {
  const config = readCase(root, name);
  const cwd = path.join(root, config.cwd);
  const run = spawnSync('node', [binFile, ...config.args], { cwd, encoding: 'utf8' });
  const css = fs.readFileSync(path.join(cwd, config.output), 'utf8');
  return { text: `${run.stdout}${run.stderr}exit:${run.status}\n`, css };
}

function listCases() {
  return fs.readdirSync(goldenDir).filter((name) => fs.existsSync(path.join(goldenDir, name, 'case.json')));
}

const root = copyFixtures();
for (const name of listCases()) {
  test(`golden case: ${name}`, () => {
    const result = runCli(root, name);
    const expectedDir = path.join(__dirname, 'expected', name);
    assert.strictEqual(result.text, fs.readFileSync(path.join(expectedDir, 'stdout.txt'), 'utf8'));
    assert.strictEqual(result.css, fs.readFileSync(path.join(expectedDir, 'output.css'), 'utf8'));
  });
}
