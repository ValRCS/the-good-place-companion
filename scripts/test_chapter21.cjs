const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const lab = require("../docs/assets/js/double-effect-lab.js");
for (let mask = 0; mask < 16; mask++) {
  const selected = lab.conditions.filter((_, i) => mask & (1 << i));
  const result = lab.evaluate(selected);
  assert.deepEqual(result.missing, lab.conditions.filter(x => !selected.includes(x)));
  assert.equal(result.feedback.startsWith("On your stipulated"), mask === 15);
}
for (const item of Object.values(lab.cases)) {
  assert.ok(item.feedback);
  assert.ok(item.selected.every(x => lab.conditions.includes(x)));
}
const html = fs.readFileSync(path.join(__dirname, "../docs/seasons/season-02/episode-07.html"), "utf8");
assert.equal((html.match(/<details class="spoiler critical" data-critical>/g) || []).length, 9);
for (const value of [...lab.conditions, ...Object.keys(lab.cases)]) assert.ok(html.includes('value="' + value + '"'));
assert.ok(html.includes("artificial-moral-status.js"));
assert.ok(html.includes("double-effect-lab.js"));
assert.ok(html.includes("data-reset"));
console.log("Chapter 21: all 16 condition combinations, three scenarios and HTML controls passed");
