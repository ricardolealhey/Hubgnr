import test from 'node:test';
import assert from 'node:assert/strict';
import { hasExactlyOneAffectedRow } from '../src/affectedRows.js';

test('accepts exactly one affected row with a non-empty string id', () => {
  assert.equal(hasExactlyOneAffectedRow([{ id: 'row-1' }]), true);
});

test('rejects zero affected rows', () => {
  assert.equal(hasExactlyOneAffectedRow([]), false);
});

test('rejects multiple affected rows', () => {
  assert.equal(hasExactlyOneAffectedRow([{ id: 'row-1' }, { id: 'row-2' }]), false);
});

test('rejects a single row with a missing, blank, or non-string id', () => {
  for (const row of [{}, { id: '' }, { id: '   ' }, { id: 0 }, { id: null }]) {
    assert.equal(hasExactlyOneAffectedRow([row]), false);
  }
});

test('rejects missing or non-array results', () => {
  for (const value of [undefined, null, {}, { id: 'row-1' }]) {
    assert.equal(hasExactlyOneAffectedRow(value), false);
  }
});
