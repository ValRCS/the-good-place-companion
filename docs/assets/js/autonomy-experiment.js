"use strict";
(() => {
 const root = document.getElementById("autonomy-experiment"); if (!root) return;
 const checked = n => root.querySelector('input[name="'+n+'"]:checked')?.value;
 const update = () => {
  const accurate = checked("information") === "accurate";
  const findings = [accurate ? "Accurate information supplied." : "Concern: incomplete or misleading information.", accurate && checked("consent")==="yes" ? "Informed agreement indicated." : "Concern: informed consent not established.", checked("withdrawal")==="yes" ? "Withdrawal permitted." : "Concern: freedom to withdraw absent.", checked("purpose")==="harm" ? "Concern: deliberately harmful purpose." : "No deliberately harmful purpose selected; risks still need assessment."];
  root.querySelector("#autonomy-result").textContent = findings.join(" ");
 };
 root.addEventListener("change",update);
 root.querySelector("#autonomy-reset").addEventListener("click", () => { root.querySelectorAll("input").forEach(i => { i.checked=i.defaultChecked; }); update(); });
 update();
})();
