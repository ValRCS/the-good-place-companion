"use strict";
(() => {
  const sections = [...document.querySelectorAll("details[data-critical]")];
  const controls = document.querySelector(".spoiler-controls");
  const expand = document.getElementById("expand-spoilers");
  const collapse = document.getElementById("collapse-spoilers");
  if (!sections.length || !controls || !expand || !collapse) return;
  const update = () => {
    expand.disabled = sections.every(section => section.open);
    collapse.disabled = sections.every(section => !section.open);
  };
  sections.forEach(section => {
    section.open = false;
    section.addEventListener("toggle", update);
  });
  const setAll = open => {
    sections.forEach(section => { section.open = open; });
    update();
  };
  expand.addEventListener("click", () => {
    if (window.confirm("Reveal all protected sections? Finish Season 1 first.")) setAll(true);
  });
  collapse.addEventListener("click", () => { setAll(false); expand.focus(); });
  window.addEventListener("pageshow", event => { if (event.persisted) setAll(false); });
  controls.hidden = false;
  update();
})();
