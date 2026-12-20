(function () {
  "use strict";
  const responses = {
    evidence: "Waiting protects against premature belief, but delay may itself be risky. What evidence could arrive in time?",
    trust: "Shared history supports trust while leaving you vulnerable. What would count as a reason to revise your judgment?",
    conditional: "Provisional trust combines reliance with preparation. Can you remain open to the other person's goodwill?"
  };
  function summarize(values) {
    return { mean: values.reduce((a, b) => a + b, 0) / values.length, lowest: Math.min(...values) };
  }
  function initialize(doc) {
    doc.querySelectorAll("[data-trust-lab]").forEach(lab => {
      lab.addEventListener("change", event => {
        if (event.target.name === "trust-choice") {
          lab.querySelector("[data-trust-result]").textContent = responses[event.target.value] || "Choose a response.";
        }
      });
    });
    doc.querySelectorAll("[data-virtue-lab]").forEach(lab => {
      const sliders = Array.from(lab.querySelectorAll("[data-virtue]"));
      const initial = sliders.map(slider => slider.value);
      function refresh() {
        sliders.forEach(slider => { slider.nextElementSibling.textContent = slider.value; });
        const result = summarize(sliders.map(slider => Number(slider.value)));
        lab.querySelector("[data-virtue-result]").textContent =
          "Mean " + result.mean.toFixed(1) + "/10 · Lowest " + result.lowest + "/10";
      }
      sliders.forEach(slider => slider.addEventListener("input", refresh));
      lab.querySelector("[data-virtue-reset]").addEventListener("click", () => {
        sliders.forEach((slider, index) => { slider.value = initial[index]; });
        refresh();
      });
      refresh();
    });
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { summarize, responses };
  if (typeof document !== "undefined") initialize(document);
})();
