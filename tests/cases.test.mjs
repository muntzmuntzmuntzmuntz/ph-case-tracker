import test from 'node:test';
import assert from 'node:assert/strict';
import { entries, unique, custody, elapsed, validateEntries, matchesStatus, SNAPSHOT } from '../src/app/cases.ts';

test('snapshot integrity and chamber totals', () => {
  assert.deepEqual(validateEntries(entries), []);
  assert.match(SNAPSHOT, /^\d{4}-\d{2}-\d{2}$/);
  for (const [scope, people, records, held] of [['all',25,29,4], ['senate',10,11,2], ['house',15,18,2]]) {
    const rows = entries.filter(e => scope === 'all' || e.chamber === scope);
    assert.deepEqual([unique(rows), rows.length, unique(rows, custody)], [people, records, held]);
  }
});

test('each current record has a named initiating-party reference', () => {
  for (const entry of entries) {
    assert.ok(entry.sources?.some(source => source.publisher.trim() && source.url), entry.id);
  }
});

const sample = entries[0];
const offset = days => new Date(Date.parse(SNAPSHOT) + days * 86400000).toISOString().slice(0, 10);

test('a proposed snapshot must be valid and cover the records and sources', () => {
  assert.ok(validateEntries([], '2026-02-30').length);
  assert.ok(validateEntries([{...sample, date: SNAPSHOT}], offset(-1)).length);
  assert.ok(validateEntries([{...sample, sources: [{publisher: 'Example', url: 'https://example.org', publishedOn: SNAPSHOT}]}], offset(-1)).length);
  assert.deepEqual(validateEntries(entries, offset(1)), []);
});
test('identity is independent of name and record count', () => {
  assert.equal(unique([sample, {...sample, name: 'Alias'}]), 1);
  assert.equal(unique([sample, {...entries[1], name: sample.name}]), 2);
});

test('first detention stops only the relevant clock, including after release', () => {
  const open = {...sample, date: offset(-8), detained: null};
  const held = {...open, status: 'detained', detained: offset(-6)};
  const released = {...held, status: 'bail'};
  assert.equal(elapsed(open), 8);
  assert.equal(elapsed(held), 2);
  assert.equal(elapsed(released), 2);
  assert.equal(custody(released), false);
  assert.deepEqual(validateEntries([released]), []);
  assert.equal(elapsed({...held, detained: open.date}), 0);
});

test('charges and outcomes stay separate from complaints and investigations', () => {
  for (const status of ['charged','dismissed','convicted','acquitted','bail']) {
    const row = {...sample, status};
    assert.ok(matchesStatus(row, status));
    assert.ok(!matchesStatus(row, 'open-group'));
  }
  assert.ok(matchesStatus({...sample, status: 'formal-complaint'}, 'open-group'));
  assert.ok(matchesStatus({...sample, status: 'warrant'}, 'wanted-group'));
  assert.equal(entries.filter(e => matchesStatus(e, 'custody-group')).length, 4);
});

test('rejects inconsistent records and malformed metadata', () => {
  assert.ok(validateEntries([sample, sample]).length);
  for (const change of [
    {former:true}, {politicianId:'missing'}, {date:'2026-02-30'}, {date:'2024-12-31'},
    {date:offset(1)}, {status:'detained', detained:null}, {status:'unknown'},
    {detained:'2025-01-01'}, {detained:offset(1)}, {sources:[{publisher:'Example', url:'invalid'}]},
    {sources:[{url:'https://example.org'}]},
    {sources:[{publisher:'Example', url:'https://example.org', verifiedOn:'2026-02-30'}]}
  ]) assert.ok(validateEntries([{...sample, ...change}]).length, JSON.stringify(change));
});
