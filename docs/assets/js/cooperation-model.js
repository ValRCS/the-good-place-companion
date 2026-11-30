"use strict";
(() => {
  const model = document.getElementById("cooperation-model");
  if (!model) return;
  const initial = {cooperation:65, trust:55, pressure:70, support:60};
  const keys = Object.keys(initial);
  const fields = Object.fromEntries(keys.map(k => [k, document.getElementById("coop-" + k)]));
  const result = document.getElementById("coop-result");
  const reset = document.getElementById("coop-reset");
  if (!result || !reset || keys.some(k => !fields[k])) return;
  const update = () => {
    const v = Object.fromEntries(keys.map(k => [k, Number(fields[k].value)]));
    keys.forEach(k => { document.getElementById("coop-" + k + "-value").value = v[k]; });
    const score = Math.round(.35*v.cooperation + .30*v.trust + .20*v.support + .15*(100-v.pressure));
    result.textContent = "Illustrative index: " + score + "/100. " + (score >= 70 ? "Strong modeled resilience." : score >= 45 ? "Cooperation remains possible under substantial challenges." : "Limited modeled support for sustained cooperation.");
  };
  keys.forEach(k => fields[k].addEventListener("input", update));
  reset.addEventListener("click", () => { keys.forEach(k => fields[k].value = initial[k]); update(); });
  reset.disabled = false;
  update();
})();
