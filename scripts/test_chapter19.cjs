const assert=require("node:assert/strict");
const {cases,feedback}=require("../docs/assets/js/trolley-lab.js");
const r=require("../docs/assets/js/relationship-ethics.js");
assert.equal(cases.length,7);assert.equal(new Set(cases.map(c=>c[0])).size,7);for(let i=0;i<7;i++){assert.ok(feedback(i,0));assert.ok(feedback(i,1));assert.notEqual(feedback(i,0),feedback(i,1));}assert.equal(r.feedback.length,4);assert.ok(r.feedback.every(Boolean));console.log("Chapter 19: all 14 trolley interpretations and four counselling responses passed");
