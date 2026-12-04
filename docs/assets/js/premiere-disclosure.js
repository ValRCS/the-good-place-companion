"use strict";
(() => {
 const sections = [...document.querySelectorAll("details[data-critical][data-part]")];
 const controls = document.querySelector(".spoiler-controls");
 const first = document.getElementById("expand-chapter-14"), both = document.getElementById("expand-chapter-15"), close = document.getElementById("collapse-premiere");
 if (!sections.length || !controls || !first || !both || !close) return;
 const collapse = () => sections.forEach(s => { s.open = false; });
 collapse();
 first.addEventListener("click", () => { if (window.confirm("Finished Chapter 14? Only Chapter 14 will open.")) { collapse(); sections.filter(s => s.dataset.part === "1").forEach(s => { s.open = true; }); } });
 both.addEventListener("click", () => { if (window.confirm("Finished both chapters 14–15?")) sections.forEach(s => { s.open = true; }); });
 close.addEventListener("click", () => { collapse(); first.focus(); });
 window.addEventListener("pageshow", e => { if (e.persisted) collapse(); });
 controls.hidden = false;
})();
