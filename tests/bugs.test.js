import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { countBugs, filterBugs, readTracker, saveBug, validateBug } from '../src/bugs.js';

const sample = JSON.parse(await readFile(new URL('../bugtrack-starter-data.json', import.meta.url)));
const starter = { bugs: sample, nextNumber: 9 };
const fields = { title: 'New issue', description: 'Detailed report', severity: 'High', status: 'Resolved' };
const time = new Date('2026-12-23T14:00:00Z');

test('sample metrics match the eight supplied bugs', () => {
  assert.deepEqual(countBugs(sample), { Total: 8, Open: 4, 'In progress': 2, Resolved: 2 });
});

test('search combines title, severity and status filters', () => {
  const matches = filterBugs(sample, { query: ' LOGIN ', severity: 'Medium', status: 'Resolved' });
  assert.deepEqual(matches.map(({ id }) => id), ['BUG-006']);
});

test('validation trims text and enforces the required fields and their limits', () => {
  assert.deepEqual(validateBug({ ...fields, title: ' ', description: '', severity: '' }, false).errors, {
    title: 'Enter a title between 1 and 100 characters.',
    description: 'Enter a description between 1 and 500 characters.',
    severity: 'Choose Low, Medium, or High.',
  });
  const valid = validateBug({ ...fields, title: ' a ', description: ' b ' }, false);
  assert.deepEqual(valid.fields, { title: 'a', description: 'b', severity: 'High', status: 'Open' });
  assert.deepEqual(validateBug({ ...fields, title: 'a'.repeat(100), description: 'b'.repeat(500) }, false).errors, {});
  assert.deepEqual(Object.keys(validateBug({ ...fields, title: 'a'.repeat(101), description: 'b'.repeat(501) }, false).errors), ['title', 'description']);
});

test('create assigns sequential IDs and timestamps, sets Open and never reuses a deleted ID', () => {
  const first = saveBug(starter, fields, undefined, time);
  assert.deepEqual(first.bugs[0], { ...fields, status: 'Open', id: 'BUG-009', createdAt: time.toISOString() });
  const afterDelete = { ...first, bugs: sample };
  assert.equal(saveBug(afterDelete, fields, undefined, time).bugs[0].id, 'BUG-010');
});

test('edit preserves ID and creation date and rejects an already deleted record', () => {
  const edited = saveBug(starter, { ...fields, id: 'other', createdAt: 'other' }, 'BUG-001', time);
  const bug = edited.bugs[0];
  assert.equal(bug.id, 'BUG-001');
  assert.equal(bug.createdAt, sample[0].createdAt);
  assert.equal(bug.status, 'Resolved');
  assert.throws(() => saveBug(starter, fields, 'BUG-099'), /deleted/);
});

test('storage seeds on first use and preserves an intentionally empty list', () => {
  assert.deepEqual(readTracker({ getItem: () => null }, sample), starter);
  const empty = { bugs: [], nextNumber: 11 };
  assert.deepEqual(readTracker({ getItem: () => JSON.stringify(empty) }, sample), empty);
});
