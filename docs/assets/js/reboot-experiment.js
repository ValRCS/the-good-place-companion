"use strict";
(function () {
  function probabilities(pct, rounds) {
    if (!Number.isInteger(pct) || pct < 0 || pct > 100 || !Number.isInteger(rounds) || rounds < 1 || rounds > 802) throw new RangeError("Invalid probability or rounds");
    const logSurvival = rounds * Math.log1p(-pct / 100);
    return { survive: Math.exp(logSurvival), discover: -Math.expm1(logSurvival) };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { probabilities };
  if (typeof document === "undefined") return;
  const form = document.getElementById("reboot-model");
  if (!form) return;
  const p = document.getElementById("reboot-p"), n = document.getElementById("reboot-n");
  const format = v => v > 0 && v < .0001 ? "<0.01%" : v === 1 ? "100%" : v > .99995 ? ">99.99%" : (v * 100).toFixed(2) + "%";
  function update() {
    if (!form.checkValidity()) { document.getElementById("reboot-error").textContent = "Enter whole numbers in the stated ranges."; return; }
    const a = Number(p.value), b = Number(n.value), v = probabilities(a,b);
    document.getElementById("reboot-error").textContent = "";
    document.getElementById("reboot-survive").textContent = format(v.survive);
    document.getElementById("reboot-discover").textContent = format(v.discover);
    const points = Array.from({length: 101}, (_,i) => (i ? "L" : "M") + (30 + 2.8*i) + " " + (118 - 110 * (i === 0 ? 1 : Math.pow(1-a/100,b*i/100)))).join(" ");
    document.getElementById("reboot-line").setAttribute("d", points);
    document.getElementById("reboot-chart-end").textContent = b + " rounds";
  }
  form.addEventListener("submit", e => { e.preventDefault(); update(); });
  form.addEventListener("input", update);
  form.addEventListener("reset", () => setTimeout(update,0));
  update();
})();
