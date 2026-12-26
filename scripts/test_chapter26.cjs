const assert = require('node:assert/strict');
const {responses, response, attach} = require('../docs/assets/js/somewhere-else.js');
for (const [group, items] of Object.entries(responses)) {
  for (const [value, message] of Object.entries(items)) {
    assert.equal(response(group, value), message);
    assert.ok(message.length > 30);
  }
}
assert.equal(response('motive', 'missing'), undefined);
for (const [group, items] of Object.entries(responses)) {
  const value = Object.keys(items)[0];
  const input = {checked: true, dataset: {choice: group}, value, addEventListener(event, handler) { assert.equal(event, 'change'); this.handler = handler; }};
  const feedback = {};
  attach({querySelectorAll: () => [input], querySelector: selector => selector === `[data-feedback="${group}"]` ? feedback : null});
  input.handler();
  assert.equal(feedback.textContent, response(group, value));
  input.checked = false;
  feedback.textContent = 'unchanged';
  input.handler();
  assert.equal(feedback.textContent, 'unchanged');
}
console.log('Chapter 26 exercise checks passed.');
