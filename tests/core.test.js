import test from 'node:test';
import assert from 'node:assert/strict';
import { getCompatibilityScore, getSharedInterests, getOverlapPercent } from '../src/utils/matching.js';
import { validate, validators } from '../src/utils/validation.js';

test('shared interests returns only common items', () => assert.deepEqual(getSharedInterests(['Music','Travel'], ['Travel','Gaming']), ['Travel']));
test('overlap percentage uses union of interests', () => assert.equal(getOverlapPercent(['Music','Travel'], ['Travel','Gaming']), 33));
test('compatibility score stays between zero and one hundred', () => {
  const score = getCompatibilityScore({ interests:['Music','Travel'] }, { age:22, city:'Delhi', interests:['Music','Travel'] }, { minAge:18, maxAge:30 });
  assert.ok(score >= 0 && score <= 100);
});
test('invalid email and weak password are rejected', () => {
  assert.notEqual(validators.email('not-an-email'), ''); assert.notEqual(validators.password('weak'), '');
});
test('form validation returns only failing fields', () => {
  const errors = validate({name:'A',email:'bad@example',password:'pass'}, {name:validators.name,email:validators.email,password:validators.password});
  assert.deepEqual(Object.keys(errors).sort(), ['email','name','password']);
});
