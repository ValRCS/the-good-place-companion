(() => {
"use strict";
const factors=[["intentions","Intentions",25],["actions","Actions personally performed",35],["outcomes","Beneficial outcomes",25],["character","Enduring character",15]];
if (!document.getElementById("moral-credit")) return;
const sliders=factors.map(([id])=>document.getElementById("credit-"+id));
const summary=document.getElementById("credit-summary");
function update(){const values=sliders.map(s=>Number(s.value));const sum=values.reduce((a,b)=>a+b,0);factors.forEach(([id],i)=>{document.getElementById("weight-"+id).textContent=String(values[i]);});summary.textContent=sum===0?"No priorities selected.":factors.map(([,label],i)=>label+": "+(100*values[i]/sum).toFixed(1)+"%").join("; ")+". Rounded percentages; not a moral score.";}
sliders.forEach(s=>s.addEventListener("input",update));
document.getElementById("credit-reset").addEventListener("click",()=>{sliders.forEach((s,i)=>{s.value=factors[i][2];});update();});update();
})();
