"use strict";
(function () {
  function retained(flags) { return flags.filter(x=>!x).length; }
  if (typeof module !== "undefined" && module.exports) module.exports = { retained };
  if (typeof document === "undefined") return;
  const form=document.getElementById("continuity-model"); if(!form)return;
  function update(){
    const flags=Array.from(form.querySelectorAll('input[name="removed"]'),x=>x.checked);
    document.getElementById("identity-count").textContent=retained(flags)+" of "+flags.length+" features retained";
    const answer=form.querySelector('input[name="identity-answer"]:checked').value;
    document.getElementById("identity-comment").textContent=answer==="yes"?"What continuity is sufficient, and would the answer change if other features were removed?":answer==="no"?"Which features are essential, and why?":"Different accounts prioritize different forms of continuity; there is no universally accepted numerical threshold.";
  }
  form.addEventListener("change",update);
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("reset",()=>setTimeout(update,0));
  update();
})();
