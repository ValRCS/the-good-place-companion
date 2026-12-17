"use strict";
(() => {
  const conditions = ["act", "intent", "means", "proportion"];
  // Starting judgments are illustrative, not determinations of moral fact.
  const cases = {
    disclose: { selected: ["act", "intent", "means"], feedback: "An independent aim is informed choice. Distress is foreseeable; weigh proportionality, privacy and alternatives." },
    breakup: { selected: [], feedback: "If separation is the intended outcome or instrument, the intention or means conditions are not established. Reconsider the act itself." },
    delay: { selected: ["intent", "means"], feedback: "Seeking a less harmful alternative may be reasonable, but withholding relevant information can compromise autonomy. Assess the act and proportionality." }
  };
  function evaluate(selected) {
    const missing = conditions.filter(key => !selected.includes(key));
    return { missing, feedback: missing.length
      ? "Double-effect justification incomplete: reconsider " + missing.map(key => ({act:"the act",intent:"intention",means:"causal means",proportion:"proportionality"})[key]).join(", ") + "."
      : "On your stipulated judgments, all four conditions are satisfied. This is a conditional assessment, not a verdict under every ethical theory." };
  }
  if (typeof module !== "undefined") module.exports = { conditions, cases, evaluate };
  if (typeof document === "undefined") return;
  const root = document.querySelector("[data-double-effect]");
  if (!root) return;
  const radios = [...root.querySelectorAll('input[type="radio"]')];
  const checks = [...root.querySelectorAll('input[type="checkbox"]')];
  const result = root.querySelector("[data-dde-result]");
  const feedback = root.querySelector("[data-case-feedback]");
  const render = () => { result.textContent = evaluate(checks.filter(x => x.checked).map(x => x.value)).feedback; };
  const loadCase = () => {
    const chosen = cases[radios.find(x => x.checked)?.value] || cases.disclose;
    feedback.textContent = chosen.feedback;
    checks.forEach(x => { x.checked = chosen.selected.includes(x.value); });
    render();
  };
  radios.forEach(x => x.addEventListener("change", loadCase));
  checks.forEach(x => x.addEventListener("change", render));
  root.querySelector("[data-reset]").addEventListener("click", loadCase);
  loadCase();
})();
