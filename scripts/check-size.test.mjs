import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const bootstrap = '<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>';
const loader = '<script defer src="/_vercel/insights/script.js"></script>';
const analyticsError = /index\.html must contain only the analytics bootstrap and loader/;

function checkScripts(t, scripts) {
  const root = mkdtempSync(join(tmpdir(), 'check-size-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'dist'));
  const checker = join(root, 'scripts', 'check-size.mjs');
  copyFileSync(new URL('./check-size.mjs', import.meta.url), checker);
  writeFileSync(join(root, 'dist', 'index.html'), `<!doctype html><html lang="en"><head><title>Fixture</title></head><body>${scripts}</body></html>`);

  const result = spawnSync(process.execPath, [checker], {
    cwd: root,
    encoding: 'utf8',
    timeout: 10_000,
  });
  assert.ifError(result.error);
  assert.equal(result.signal, null);
  return result;
}

test('accepts the approved Vercel scripts', (t) => {
  const result = checkScripts(t, bootstrap + loader);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  assert.match(result.stdout, /Budget check passed\./);
});

test('rejects an extra script', (t) => {
  const result = checkScripts(t, bootstrap + loader + '<script>console.log("extra")</script>');
  assert.equal(result.status, 1);
  assert.match(result.stderr, analyticsError);
});

test('rejects missing analytics', async (t) => {
  for (const [name, scripts] of [
    ['both scripts are missing', ''],
    ['the bootstrap is missing', loader],
    ['the loader is missing', bootstrap],
  ]) {
    await t.test(name, (t) => {
      const result = checkScripts(t, scripts);
      assert.equal(result.status, 1);
      assert.match(result.stderr, analyticsError);
    });
  }
});

test('rejects a script from another host', (t) => {
  const result = checkScripts(t, bootstrap + '<script defer src="https://example.com/_vercel/insights/script.js"></script>');
  assert.equal(result.status, 1);
  assert.match(result.stderr, analyticsError);
  assert.match(result.stderr, /index\.html references a third-party host: example\.com/);
});

test('allows the Mycroft link and rejects requests for external resources', (t) => {
  const url = 'https://mycroft-gules-nu.vercel.app/';
  const link = checkScripts(t, bootstrap + loader + `<a href="${url}">Live site</a>`);
  assert.equal(link.status, 0, link.stderr);
  for (const tag of [`<img src="${url}">`, `<a href="${url}other">Other</a>`]) {
    const result = checkScripts(t, bootstrap + loader + tag);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /references a third-party host: mycroft-gules-nu.vercel.app/);
  }
});
