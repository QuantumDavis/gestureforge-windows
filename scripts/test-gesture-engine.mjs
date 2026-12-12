import fs from 'node:fs';
import assert from 'node:assert/strict';
import ts from 'typescript';

const source = fs.readFileSync(new URL('../src/gestureEngine.ts', import.meta.url), 'utf8');
const compiled = ts.transpile(source, {
  target: ts.ScriptTarget.ES2021,
  module: ts.ModuleKind.CommonJS,
});
const exports = {};
new Function('exports', compiled)(exports);

const landmarks = Array.from({ length: 21 }, (_, index) => ({
  x: 0.12 + (index % 5) * 0.035 + Math.floor(index / 5) * 0.003,
  y: 0.16 + Math.floor(index / 5) * 0.055 + (index % 5) * 0.002,
  z: index * 0.001,
}));
const descriptor = exports.describeHand(landmarks);
assert.ok(descriptor, '21-point hand should produce a descriptor');
assert.equal(descriptor.length, 210, 'descriptor should contain 210 pairwise distances');
assert.equal(exports.scoreTemplate(descriptor, descriptor), 1, 'a template should perfectly match itself');

const samples = Array.from({ length: 15 }, () => descriptor);
const average = exports.averageDescriptors(samples);
assert.ok(average, '15 samples should average successfully');
assert.ok(Math.abs(exports.scoreTemplate(average, descriptor) - 1) < 1e-9, 'averaged static samples should retain the pose');

const definition = {
  id: 'test-pose',
  name: 'Test pose',
  template: average,
  actions: [{ type: 'click', button: 'left' }],
  holdMs: 850,
  cooldownMs: 1400,
  enabled: true,
  createdAt: Date.now(),
};
assert.equal(exports.isGestureDefinition(definition), true, 'calibrated definition should pass validation');
assert.equal(exports.isGestureDefinition({ ...definition, template: [] }), false, 'invalid template should be rejected');

console.log('Gesture engine checks passed: 21 landmarks, 210-value descriptor, sample averaging, self-match, and definition validation.');
