"use strict";
(() => {
 const root = document.getElementById("identity-experiment"); if (!root) return;
 const traits = [...root.querySelectorAll('[name="trait"]')], radios = [...root.querySelectorAll('[name="identity"]')];
 const messages = {yes:"Identity may persist despite memory loss; compare bodily and continuity accounts.",no:"Which lost characteristic is necessary? Consider ordinary forgetting and transitivity.",uncertain:"Compare memory-based, continuity-based and bodily accounts."};
 const update = () => {
  root.querySelector("#identity-count").textContent = traits.filter(t => t.checked).length + " of " + traits.length + " characteristics retained";
  root.querySelector("#identity-result").textContent = messages[radios.find(r => r.checked)?.value || "uncertain"];
 };
 root.addEventListener("change", update);
 root.querySelector("#identity-reset").addEventListener("click", () => { [...traits,...radios].forEach(t => { t.checked = t.defaultChecked; }); update(); });
 update();
})();
