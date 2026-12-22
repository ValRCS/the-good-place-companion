"use strict";
const responses = {
  deception: {
    truth: "Honesty preserves a principle. Does an unjust aggressor have an entitlement to a truthful answer?",
    lie: "Protective deception may be justified by consequences or by context. How do you distinguish protection from self-serving rationalization?",
    evade: "Refusal may avoid a false assertion, but it may not protect the innocent person. Consider whether silence itself misleads.",
    context: "Particularism asks which reasons matter here. Contextual judgment still needs an account of why the facts justify your choice."
  },
  duty: {
    forbidden: "If the act creates disproportionate harm, it might be forbidden. A proportionate voluntary cost does not by itself make help wrong.",
    permissible: "Permissibility includes supererogatory actions. A neutral act is merely allowed; an admirable optional act is beyond duty.",
    obligatory: "A duty may arise from prior responsibility, special relationships or a sufficiently easy rescue. The description leaves room for disagreement.",
    supererogatory: "An admirable, proportionate action that is permissible to omit is supererogatory. Prior responsibility could instead make it obligatory."
  }
};
const comparisons = {
  classic: ["Do not switch", "Five people bear the harm.", "Switch", "One other person bears the harm.", "The stipulated options distribute harm among other people."],
  portal: ["Use the pin", "Michael escapes; Eleanor remains.", "Give Eleanor the pin", "Eleanor escapes; Michael remains.", "The agent can voluntarily accept the cost. This changes the choice set rather than resolving every trolley case."]
};
function response(group, value) {
  return group === "comparison" ? comparisons[value]?.[4] : responses[group]?.[value];
}
function attach(root) {
  root.querySelectorAll("[data-choice]").forEach(input => {
    input.addEventListener("change", () => {
      if (!input.checked) return;
      const group = input.dataset.choice, value = input.value;
      const result = root.querySelector('[data-feedback="' + group + '"]');
      const message = response(group, value);
      if (result && message) result.textContent = message;
      if (group === "comparison" && comparisons[value]) {
        ["left", "left-text", "right", "right-text"].forEach((key, i) => {
          const item = root.querySelector("[data-comparison-" + key + "]");
          if (item) item.textContent = comparisons[value][i];
        });
      }
    });
  });
}
if (typeof module !== "undefined") module.exports = { response, comparisons, responses, attach };
if (typeof document !== "undefined") document.querySelectorAll("[data-ethics-lab]").forEach(attach);
