import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('jobs.json has clean schema and no placeholder copy typos', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(root, 'src/data/jobs.json'), 'utf8'));
  assert.ok(Array.isArray(jobs) && jobs.length >= 4);
  for (const job of jobs) {
    assert.ok(job.id && job.title && job.department && job.location && job.postedDate);
    assert.ok(!job.description.includes('valid construction'), 'Typo should be fixed');
  }
});

test('CSS fixes --font-tech quotes and removes post-tailwind @import url', () => {
  const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
  assert.ok(!css.includes('\'"Space Grotesk"\''), '--font-tech must not contain nested double quotes');
  assert.ok(!css.includes('@import url('), 'Google Fonts should load via index.html');
  assert.ok(css.includes('prefers-reduced-motion'), 'CSS should include prefers-reduced-motion');
});

test('routing, ErrorBoundary, SPA rewrite, and SEO assets exist', () => {
  const app = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8');
  assert.ok(app.includes('path="*"'), 'App.jsx must have catch-all 404 route');
  assert.ok(app.includes('ErrorBoundary'), 'App.jsx must wrap routes in ErrorBoundary');
  assert.ok(app.includes('MotionConfig'), 'App.jsx must respect reducedMotion="user"');

  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(!html.includes('<title>hr-template</title>'), 'index.html must have branded title');
  assert.ok(html.includes('property="og:title"'), 'index.html must include Open Graph metadata');
  assert.ok(fs.existsSync(path.join(root, 'public/robots.txt')), 'robots.txt should exist');
  assert.ok(fs.existsSync(path.join(root, 'public/sitemap.xml')), 'sitemap.xml should exist');
  assert.ok(fs.existsSync(path.join(root, 'vercel.json')), 'vercel.json should exist');
  assert.ok(!fs.existsSync(path.join(root, 'src/pages/Legal.jsx')), 'unused Legal.jsx should be removed');
});

test('no placeholder href="#" links remain in Services or Footer', () => {
  const services = fs.readFileSync(path.join(root, 'src/components/sections/Services.jsx'), 'utf8');
  const footer = fs.readFileSync(path.join(root, 'src/components/layout/Footer.jsx'), 'utf8');
  assert.ok(!services.includes('href="#"'), 'Services must not contain href="#"');
  assert.ok(!footer.includes('href="#"'), 'Footer must not contain href="#"');
});
