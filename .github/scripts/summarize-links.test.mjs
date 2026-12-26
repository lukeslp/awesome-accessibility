import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {spawnSync} from 'node:child_process';

const entry = (url, code) => ({url, status: code ? {code} : {text: 'Timeout'}});
const report = (success = [], errors = [], timeouts = []) => ({
  detailed_stats: true,
  success_map: {'README.md': success},
  error_map: {'README.md': errors},
  timeout_map: {'README.md': timeouts},
});
const pending = report([], [], [entry('https://example.com/slow')]);

function summarize(first, retry, strict = true) {
  const dir = mkdtempSync(join(tmpdir(), 'a11y-summary-test-'));
  try {
    const input = join(dir, 'first.json');
    const second = join(dir, 'retry.json');
    writeFileSync(input, JSON.stringify(first));
    writeFileSync(second, JSON.stringify(retry));
    const env = {...process.env, FAIL_ON_ERRORS: String(strict)};
    delete env.GITHUB_STEP_SUMMARY;
    return spawnSync(process.execPath, [resolve('.github/scripts/summarize-links.mjs'), input, second], {encoding: 'utf8', env});
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
}

test('a confirmed retry resolves the original timeout', () => {
  const result = summarize(pending, report([entry('https://example.com/slow', 200)]));
  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| reachable on retry \| 1 \|/);
  assert.match(result.stdout, /\| timed out \| 0 \|/);
});

test('a dead link still fails main when another URL recovers', () => {
  const first = report([], [entry('https://example.com/dead', 404)], [entry('https://example.com/slow')]);
  const result = summarize(first, report([entry('https://example.com/slow', 200)]));
  assert.equal(result.status, 1);
  assert.match(result.stdout, /\| failed \| 1 \|/);
});

test('bot-blocked retries remain unverified', () => {
  for (const code of [403, 429]) {
    const result = summarize(pending, report([entry('https://example.com/slow', code)]));
    assert.equal(result.status, 0);
    assert.match(result.stdout, /\| reachable on retry \| 0 \|/);
    assert.match(result.stdout, /\| bot-blocked or rate-limited \| 1 \|/);
  }
});

test('an unresolved timeout is reported on main without failing', () => {
  const result = summarize(pending, pending);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| timed out \| 1 \|/);
});

test('pull requests report an unresolved timeout without failing', () => {
  const result = summarize(pending, pending, false);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| timed out \| 1 \|/);
});

const service = 'https://example.org/service';
const unavailable = report([], [entry(service, 503)]);

test('only an unambiguous HTTP success clears a service failure', () => {
  const ok = summarize(unavailable, report([entry(service, 200)]));
  assert.equal(ok.status, 0);
  assert.match(ok.stdout, /reachable on retry \| 1/);
  for (const retry of [
    report(), report([entry(service)]), report([entry(service, 403)]),
    report([entry(service, 429)]), report([], [], [entry(service)]),
    report([entry(service, 200)], [], [entry(service)]),
    report([entry(service, 403), entry(service, 200)]),
    report([entry(service, 200)], [entry(service, 520)]),
    report([entry('https://example.org/other', 200)]),
    {...report(), excluded_map: {links: [entry(service)]}},
  ]) {
    const result = summarize(unavailable, retry);
    assert.equal(result.status, 1, JSON.stringify(retry));
    assert.match(result.stdout, /failed \| 1/);
  }
});

test('permanent failures cannot be overwritten by an unrelated retry report', () => {
  const first = report([], [entry(service, 503), entry(service, 404)], [entry(service)]);
  const result = summarize(first, report([entry(service, 200)]));
  assert.equal(result.status, 1);
  assert.match(result.stdout, /HTTP 404/);
});

test('select transient responses and explicit network errors for a single retry', async () => {
  const {retryableError} = await import('./recheck-timeouts.mjs');
  for (const code of [500, 502, 503, 504, 520, 522, 524]) {
    assert.equal(retryableError(entry(service, code)), true);
  }
  for (const code of [400, 403, 404, 410, 429, 501, 505, undefined]) {
    assert.equal(retryableError(entry(service, code)), false);
  }
  const network = {url: service, status: {text: 'Network error: Connection failed.'}};
  assert.equal(retryableError(network), true);
  assert.equal(summarize(report([], [network]), report([entry(service, 204)])).status, 0);
  assert.equal(summarize(report([], [network]), report([], [], [entry(service)])).status, 1);
});

test('the lower-concurrency pass receives only retry candidates, once per URL', () => {
  const dir = mkdtempSync(join(tmpdir(), 'a11y-retry-test-'));
  try {
    const input = join(dir, 'first.json');
    const output = join(dir, 'second.json');
    const fake = join(dir, 'lychee');
    const first = report([], [
      entry(service, 522), entry(service, 522), entry('https://example.org/gone', 410),
      {url: 'https://example.org/connect', status: {text: 'Network error: Connection failed.'}},
    ], [entry('https://example.org/slow')]);
    writeFileSync(input, JSON.stringify(first));
    writeFileSync(fake, `#!/usr/bin/env node
const fs = require('node:fs');
const path = process.argv[process.argv.indexOf('--output') + 1];
fs.writeFileSync(path, JSON.stringify({success_map: {}, error_map: {}, timeout_map: {}}));
`, {mode: 0o700});
    const result = spawnSync(process.execPath, ['.github/scripts/recheck-timeouts.mjs', input, output], {
      env: {...process.env, LYCHEE_BINARY: fake}, encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr);
    const urls = readFileSync(join(dir, 'recheck-input.txt'), 'utf8').trim().split('\n');
    assert.deepEqual(urls.sort(), [service, 'https://example.org/connect', 'https://example.org/slow'].sort());
    assert.equal(readFileSync(input, 'utf8'), JSON.stringify(first));
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});
