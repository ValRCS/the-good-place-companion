"use strict";
const assert = require("node:assert/strict");
const { attach } = require("../docs/assets/js/chapter25.js");
function exercise(group, value) {
  const output = {textContent: "waiting"};
  const input = {checked: true, dataset: {group}, value, addEventListener(event, callback) { assert.equal(event, "change"); this.change = callback; }};
  const root = {querySelectorAll: () => [input], querySelector: selector => selector === `[data-feedback="${group}"]` ? output : null};
  attach(root);
  input.change();
  assert.notEqual(output.textContent, "waiting");
  return output.textContent;
}
assert.match(exercise("evidence", "growth"), /Improvement/);
assert.match(exercise("evidence", "single"), /narrow/);
assert.match(exercise("dilemma", "accept"), /suffering/);
assert.match(exercise("dilemma", "stay"), /friendship/);
assert.match(exercise("dilemma", "challenge"), /fairness/);
console.log("Chapter 25 interactive feedback OK");
