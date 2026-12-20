const assert = require("node:assert/strict");
const { summarize, responses } = require("../docs/assets/js/trust-and-growth.js");
assert.deepEqual(summarize([7, 5, 8, 6, 4]), { mean: 6, lowest: 4 });
assert.deepEqual(summarize([0, 0, 0, 0, 0]), { mean: 0, lowest: 0 });
assert.deepEqual(summarize([10, 10, 10, 10, 10]), { mean: 10, lowest: 10 });
assert.deepEqual(Object.keys(responses).sort(), ["conditional", "evidence", "trust"]);
assert.ok(Object.values(responses).every(response => response.length > 30));
console.log("Chapter 22–23 exercise model checks passed.");
