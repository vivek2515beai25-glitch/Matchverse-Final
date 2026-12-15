import assert from 'node:assert/strict';
import { validators, validate } from '../src/utils/validation.js';
import { getOverlapPercent, getSharedInterests } from '../src/utils/matching.js';

assert.equal(validators.email('a@b.co'), '');
assert.notEqual(validators.email('bad@'), '');
assert.notEqual(validators.password('short1'), '');
assert.notEqual(validators.password('longenough'), '');
assert.equal(validators.password('longenough1'), '');
assert.notEqual(validators.age(17), '');
assert.equal(validators.age(25), '');
assert.notEqual(validators.interests(['a', 'b']), '');
assert.deepEqual(Object.keys(validate({ name: '', email: 'x' }, { name: validators.name, email: validators.email })), ['name', 'email']);
assert.deepEqual(getSharedInterests(['a', 'b'], ['b', 'c']), ['b']);
assert.equal(getOverlapPercent(['a', 'b'], ['a', 'b', 'c']), 67);
assert.equal(getOverlapPercent([], []), 0);
console.log('All utility tests passed');
