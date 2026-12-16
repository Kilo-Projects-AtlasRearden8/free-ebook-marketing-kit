import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url).href;

function read(name) {
  return readFileSync(new URL(name, ROOT), 'utf8');
}

test('required files exist', () => {
  const files = [
    'idea.md',
    'README.md',
    'LICENSE',
    'STATUS.md',
    'templates/amazon-description.md',
    'templates/social-posts.md',
    'templates/launch-checklist.md',
    'templates/reader-emails.md',
    'templates/amazon-description.html',
    'templates/social-posts.html',
    'templates/launch-checklist.html',
    'templates/reader-emails.html',
  ];
  for (const file of files) {
    assert.doesNotThrow(() => read(file), `missing file: ${file}`);
  }
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing Usage section');
  assert.ok(/```bash/.test(readme), 'README missing bash code block');
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE missing exact copyright line'
  );
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README missing credit');
});

test('templates are non-empty and contain no TODO/FIXME/lorem stubs', () => {
  const mdFiles = [
    'templates/amazon-description.md',
    'templates/social-posts.md',
    'templates/launch-checklist.md',
    'templates/reader-emails.md',
  ];
  for (const file of mdFiles) {
    const content = read(file);
    assert.ok(content.length > 500, `${file} too short`);
    assert.ok(!/\bTODO\b|\bFIXME\b|Lorem ipsum|placeholder content/i.test(content), `${file} contains stub text`);
  }
});

test('amazon description template has required sections', () => {
  const content = read('templates/amazon-description.md');
  for (const section of ['Hook', 'What You Will Learn', 'Who This Is For', 'About the Author']) {
    assert.ok(content.includes(section), `missing section: ${section}`);
  }
  assert.ok(/Asdale Dynamics, LLC/.test(content), 'missing credit');
});

test('social posts template has five posts and a schedule', () => {
  const content = read('templates/social-posts.md');
  for (let i = 1; i <= 5; i++) {
    assert.ok(new RegExp(`Post ${i}`).test(content), `missing Post ${i}`);
  }
  assert.ok(/launch-week schedule/i.test(content), 'missing schedule');
});

test('launch checklist has three phases', () => {
  const content = read('templates/launch-checklist.md');
  for (const phase of ['Two weeks before launch', 'One week before launch', 'Launch day']) {
    assert.ok(content.includes(phase), `missing phase: ${phase}`);
  }
});

test('reader emails template has three emails', () => {
  const content = read('templates/reader-emails.md');
  for (let i = 1; i <= 3; i++) {
    assert.ok(new RegExp(`Email ${i}`).test(content), `missing Email ${i}`);
  }
});

test('HTML files are valid documents with print styles', () => {
  const htmlFiles = [
    'templates/amazon-description.html',
    'templates/social-posts.html',
    'templates/launch-checklist.html',
    'templates/reader-emails.html',
  ];
  for (const file of htmlFiles) {
    const content = read(file);
    assert.ok(content.startsWith('<!DOCTYPE html>'), `${file} not an HTML document`);
    assert.ok(/<html[^>]*>/.test(content), `${file} missing html tag`);
    assert.ok(/@media print/.test(content), `${file} missing print styles`);
    assert.ok(/Asdale Dynamics, LLC/.test(content), `${file} missing credit`);
  }
});
