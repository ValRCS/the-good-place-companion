"use strict";
(function () {
  const matrix = {CC:[3,3],CD:[0,5],DC:[5,0],DD:[1,1]};
  function payoff(a,b) { const v = matrix[a+b]; if (!v) throw new RangeError("Unknown strategy"); return v.slice(); }
  if (typeof module !== "undefined" && module.exports) module.exports = { payoff };
  if (typeof document === "undefined") return;
  const form = document.getElementById("cooperation-model");
  if (!form) return;
  function update() {
    const a = document.getElementById("game-a").value, b = document.getElementById("game-b").value, key = a+b, v = payoff(a,b);
    for (const k of Object.keys(matrix)) { const cell=document.getElementById("game-"+k); cell.classList.toggle("selected-payoff",k===key); if(k===key)cell.setAttribute("aria-current","true");else cell.removeAttribute("aria-current"); }
    document.getElementById("game-result").textContent = "Michael " + v[0] + ", humans " + v[1] + "; illustrative sum " + (v[0]+v[1]) + ".";
    document.getElementById("game-comment").textContent = key==="CC" ? "Both do better than under mutual defection, but each has an incentive to defect." : key==="DD" ? "Mutual defection is the Nash equilibrium of this one-shot game." : "One party exploits the other's cooperation; trust and credible commitments matter.";
  }
  form.addEventListener("change",update);
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("reset",()=>setTimeout(update,0));
  update();
})();
