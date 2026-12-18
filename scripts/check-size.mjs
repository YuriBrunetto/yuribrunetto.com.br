import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));

const HTML_BUDGET = 14 * 1024;
const CSS_BUDGET = 4 * 1024;

const ALLOWED_HOSTS = new Set([
  'yuribrunetto.com.br',
  'www.yuribrunetto.com.br',
  'github.com',
  'www.github.com',
  'linkedin.com',
  'www.linkedin.com',
]);

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(path));
    } else {
      out.push(path);
    }
  }
  return out;
}

const files = walk(DIST);
const failures = [];
const report = [];

function fail(message) {
  failures.push(message);
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

/* 1. No bundled JavaScript. */
const scripts = files.filter((file) => /\.(js|mjs|cjs)$/.test(file));
if (scripts.length > 0) {
  fail(`Client JavaScript found: ${scripts.map((f) => f.replace(DIST, '')).join(', ')}`);
} else {
  report.push('js files: none');
}

/* 2. Budgets. */
let htmlBytes = 0;
let cssBytes = 0;
for (const file of files) {
  const size = readFileSync(file).byteLength;
  if (file.endsWith('.html')) {
    htmlBytes += size;
    if (size > HTML_BUDGET) {
      fail(`${file.replace(DIST, '')} is ${kb(size)}, over the ${kb(HTML_BUDGET)} budget`);
    }
  }
  if (file.endsWith('.css')) {
    cssBytes += size;
  }
}
if (cssBytes > CSS_BUDGET) {
  fail(`CSS is ${kb(cssBytes)}, over the ${kb(CSS_BUDGET)} budget`);
}
report.push(`html: ${kb(htmlBytes)}`);
report.push(`css files: ${kb(cssBytes)}`);

/* 3. Stylesheets are inlined. */
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const analyticsBootstrap = 'window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };';
const analyticsLoader = '<script defer src="/_vercel/insights/script.js"></script>';
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const tags = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi)].map(([tag]) => tag);
  const bootstrapCount = tags.filter((tag) =>
    tag.replace(/^<script>/, '').replace(/<\/script>$/, '').trim() === analyticsBootstrap
  ).length;
  const loaderCount = tags.filter((tag) => tag === analyticsLoader).length;
  if (tags.length !== 2 || bootstrapCount !== 1 || loaderCount !== 1) {
    fail(`${file.replace(DIST, '')} must contain only the analytics bootstrap and loader`);
  }
  if (/<link[^>]+rel=["']stylesheet["']/i.test(html)) {
    fail(`${file.replace(DIST, '')} links a stylesheet instead of inlining it`);
  }
}
report.push('scripts: Vercel Web Analytics only');

/* 4. No third-party origin. */
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const markup = html.replaceAll('<a href="https://mycroft-gules-nu.vercel.app/"', '<a');
  const urls = markup.match(/https?:\/\/[^\s"'<>)]+/g) ?? [];
  for (const url of urls) {
    const host = new URL(url).hostname;
    if (!ALLOWED_HOSTS.has(host)) {
      fail(`${file.replace(DIST, '')} references a third-party host: ${host}`);
    }
  }
}
report.push('hosts: allowed only');

for (const line of report) {
  console.log(`  ${line}`);
}

if (failures.length > 0) {
  console.error('\nBudget check failed:');
  for (const message of failures) {
    console.error(`  - ${message}`);
  }
  process.exit(1);
}

console.log('\nBudget check passed.');
