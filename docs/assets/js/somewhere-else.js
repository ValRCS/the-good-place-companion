"use strict";
const responses = {
 motive: {owner: "Concern recognizes the owner's loss and their claim on the driver.", duty: "A sense of duty may motivate reporting even when it brings no benefit.", fear: "Fear can encourage compliance; consider whether it recognizes the owner's claim.", praise: "Praise may encourage good behaviour. Wanting it can coexist with concern for the owner."},
 principle: {owner: "An owner has a reason to reject a rule that leaves them bearing loss caused by another person.", driver: "A driver may reasonably object to reporting requirements that impose excessive burdens; inconvenience alone may not outweigh the owner's loss.", compare: "Compare the strength of each person's reasons against plausible alternative principles, rather than counting votes or granting an arbitrary veto."},
 support: {resolve: "Resolve initiates change, but maintaining it can be difficult without support.", learning: "Learning can reveal reasons and options; acting on them also takes practice.", community: "Supportive relationships can offer encouragement and accountability; Eleanor also makes choices of her own.", habits: "Habits and circumstances shape opportunities for action without automatically excusing harm."}
};
function response(group, value) { return responses[group]?.[value]; }
function attach(root) {
 root.querySelectorAll("[data-choice]").forEach(input => input.addEventListener("change", () => {
  if (!input.checked) return;
  const result = root.querySelector('[data-feedback="' + input.dataset.choice + '"]');
  const message = response(input.dataset.choice, input.value);
  if (result && message) result.textContent = message;
 }));
}
if (typeof module !== "undefined") module.exports = { response, responses, attach };
if (typeof document !== "undefined") document.querySelectorAll(".spoiler-content").forEach(attach);
