"use strict";
(() => {
  const form = document.getElementById("motivation-form");
  const output = document.getElementById("motivation-output");
  if (!form || !output) return;
  const motives = {
    reward: ["Reward alone does not confer distinctive moral worth.", "External incentive does not establish stable virtue."],
    fear: ["Avoiding punishment is not itself acting from duty.", "External compliance is not yet virtue."],
    care: ["Compassion can coexist with duty; ask which reason governs the choice.", "Concern may express developing virtue."],
    duty: ["Acting from duty can confer distinctive moral worth.", "Consider practical wisdom and stable character."]
  };
  const effects = {
    benefit: "Benefit counts in favor; compare alternatives.",
    neutral: "Compare the available alternatives, including doing nothing.",
    harm: "Harm counts against the action; compare alternatives and distinguish actual from foreseeable outcomes."
  };
  function render() {
    const data = new FormData(form);
    const motive = motives[data.get("motive")];
    const effect = effects[data.get("effect")];
    if (!motive || !effect) return;
    const items = [["Kantian ethics", motive[0]], ["Act consequentialism", effect], ["Virtue ethics", motive[1]]];
    output.replaceChildren(...items.map(([name, value]) => {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = name + ": ";
      p.append(strong, document.createTextNode(value));
      return p;
    }));
  }
  form.addEventListener("change", render);
  render();
})();
