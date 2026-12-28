// Lychee accepts 403/429 for CI continuity; report them as unverified.
import {retryableError} from './recheck-timeouts.mjs';
import {readFileSync, appendFileSync} from 'node:fs';

const report = JSON.parse(readFileSync(process.argv[2] ?? 'lychee/out.json', 'utf8'));
function isSuccess(code) {
  return Number.isInteger(code) && code >= 200 && code < 300;
}

function classify(report) {
  const results = new Map();
  // If the same URL appears in several maps, keep the strongest evidence
  // of a problem. An exclusion or timeout cannot erase a definite error.
  const add = (map, category) => {
    for (const entry of Object.values(map ?? {}).flat()) {
      if (!/^https?:\/\//.test(entry.url)) continue;
      const code = entry.status?.code;
      const kind = [403, 429].includes(code) ? 'bot-blocked or rate-limited' : category;
      const previous = results.get(entry.url);
      const transient = retryableError(entry);
      if (previous?.kind === 'failed' && (!previous.transient || kind !== 'failed')) continue;
      if (previous && kind === 'reachable' &&
          (previous.kind !== 'reachable' || !isSuccess(previous.code))) continue;
      results.set(entry.url, {url: entry.url, kind, code, transient});
    }
  };
  add(report.success_map, 'reachable');
  add(report.excluded_map, 'excluded');
  add(report.timeout_map, 'timed out');
  add(report.error_map, 'failed');
  return results;
}

const results = classify(report);
if (process.argv[3]) {
  const retry = classify(JSON.parse(readFileSync(process.argv[3], 'utf8')));
  for (const [url, first] of results) {
    if (first.kind !== 'timed out' && !(first.kind === 'failed' && first.transient)) continue;
    const next = retry.get(url);
    if (!next) continue;
    if (next.kind === 'reachable' && isSuccess(next.code)) {
      results.set(url, {...next, kind: 'reachable on retry'});
    } else if (next.kind === 'failed' || (first.kind === 'timed out' && next.kind !== 'reachable')) {
      results.set(url, next);
    }
  }
}

if (!report.detailed_stats || results.size === 0) {
  throw new Error('Expected a nonempty verbose lychee JSON report.');
}
const categories = ['reachable', 'reachable on retry', 'bot-blocked or rate-limited', 'excluded', 'failed', 'timed out'];
const lines = [
  '## Link availability', '',
  'HTTP 403/429 responses, timeouts and exclusions are **not verified by this job**, even when it is green. A reachable page is not proof of accessibility or editorial accuracy.', '',
  '| Result | Unique links |', '| --- | ---: |',
  ...categories.map(kind => `| ${kind} | ${[...results.values()].filter(r => r.kind === kind).length} |`),
  '',
];
for (const kind of categories.slice(2)) {
  const entries = [...results.values()].filter(r => r.kind === kind);
  if (entries.length === 0) continue;
  lines.push(`### ${kind}`, '');
  for (const entry of entries) {
    const url = entry.url.replaceAll('<', '%3C').replaceAll('>', '%3E').replaceAll('\n', '');
    lines.push(`- <${url}>${entry.code ? ` (HTTP ${entry.code})` : ''}`);
  }
  lines.push('');
}
const summary = lines.join('\n').trimEnd();
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
// Timeouts from a shared runner come and go between runs, so they are
// reported but only a definite error fails the job.
if (process.env.FAIL_ON_ERRORS === 'true' && [...results.values()].some(r => r.kind === 'failed')) {
  process.exitCode = 1;
}
