const assert=require("node:assert/strict");
const fs=require("node:fs");
const m=require("../docs/assets/js/artificial-moral-status.js"),d=require("../docs/assets/js/janet-debugging.js");
for(let mask=0;mask<64;mask++){const selected=m.features.filter((_,i)=>mask&(1<<i)).map(x=>x[0]);const result=m.evaluate(selected);assert.equal(result.length,5);assert.ok(result.every(Boolean));assert.equal(result[0].startsWith("Strong evidence"),selected.includes("sentience"));assert.equal(result[1].startsWith("Rational independent"),selected.includes("intelligence")&&selected.includes("autonomy"));}
for(const [rows,fn] of [[d.hypotheses,d.hypothesisFeedback],[d.choices,d.choiceFeedback]]){assert.equal(rows.length,4);assert.equal(new Set(rows.map(x=>fn(x[0]))).size,4);assert.ok(rows.every(x=>fn(x[0])===x[2]));}
const html=fs.readFileSync(require("node:path").join(__dirname,"../docs/seasons/season-02/episode-06.html"),"utf8");assert.equal((html.match(/<details class="spoiler critical" data-critical>/g)||[]).length,11);for(const [id] of [...m.features,...d.hypotheses,...d.choices])assert.ok(html.includes('value="'+id+'"'));
console.log("Chapter 20: 64 property combinations, four hypotheses, four decisions and HTML controls passed");
