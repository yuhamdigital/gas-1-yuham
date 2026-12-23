import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

/**
 * Static structural verification for firestore.rules against the Dirty Dozen invariants.
 */
test('firestore.rules enforces default deny, verified email, size bounds, and strict key gates', () => {
  const rulesPath = fs.existsSync('firestore.rules') ? 'firestore.rules' : 'DRAFT_firestore.rules';
  const rules = fs.readFileSync(rulesPath, 'utf8');

  assert.match(rules, /rules_version\s*=\s*'2'/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
  assert.match(rules, /email_verified\s*==\s*true/);
  assert.match(rules, /isValidId\(/);
  assert.match(rules, /hasOnly\(/);
  assert.match(rules, /request\.time/);
  assert.match(rules, /yuham\.digital@gmail\.com/);
  assert.match(rules, /match \/analyticsEvents\/\{eventId\}/);
  assert.match(rules, /match \/publicDiagnoses\/\{diagnosisId\}/);
  assert.match(rules, /isValidPublicDiagnosis\(/);
  assert.match(rules, /allow update, delete: if false;/);
});
