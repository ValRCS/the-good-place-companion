"use strict";
const responses = {
  evidence: {
    single: "One test is easy to compare, but pressure and a narrow task may distort the evidence.",
    pattern: "Patterns show consistency, but past conduct and unequal circumstances need interpretation.",
    growth: "Improvement recognizes change, but a starting point alone does not settle present obligations.",
    motive: "Motives and relationships add context, but motives are hard to observe and can be mixed."
  },
  dilemma: {
    accept: "Acceptance avoids additional suffering; consider the promise made to the others and the meaning of solidarity.",
    stay: "Staying honors friendship and the agreement; consider whether it adds suffering without helping the others.",
    challenge: "Challenging the terms questions their fairness; the Judge may still refuse to change them."
  }
};
function attach(root) {
  root.querySelectorAll("[data-group]").forEach(input => input.addEventListener("change", () => {
    if (!input.checked) return;
    const result = root.querySelector('[data-feedback="' + input.dataset.group + '"]');
    const message = responses[input.dataset.group]?.[input.value];
    if (result && message) result.textContent = message;
  }));
}
if (typeof module !== "undefined") module.exports = { responses, attach };
if (typeof document !== "undefined") document.querySelectorAll("[data-ch25-lab]").forEach(attach);
