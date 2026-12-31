/* PROJECT F — STAGE 4: MEDICAL UNIVERSE SUBJECT SWITCHER */
(() => {
  const root = document.getElementById("medical-universe");
  if (!root) return;
  const subjects = {
    anatomy:{symbol:"⌘",label:"SUBJECT 01 // STRUCTURE",title:"Anatomy",description:"Explore the architecture of the human body — from cells and tissues to organs and systems.",tag:"FORM • STRUCTURE • RELATIONSHIPS"},
    physiology:{symbol:"∿",label:"SUBJECT 02 // FUNCTION",title:"Physiology",description:"Discover how the body's systems work together to maintain life, balance and adaptation.",tag:"FUNCTION • REGULATION • HOMEOSTASIS"},
    biochemistry:{symbol:"✧",label:"SUBJECT 03 // MOLECULES",title:"Biochemistry",description:"Follow the molecules, pathways and reactions that power cells and connect body systems.",tag:"MOLECULES • METABOLISM • ENERGY"}
  };
  const tabs = root.querySelectorAll("[data-mu-subject]");
  const symbol = root.querySelector("#mu-symbol"), label = root.querySelector("#mu-panel-label");
  const title = root.querySelector("#mu-panel-title"), description = root.querySelector("#mu-panel-description");
  const tag = root.querySelector("#mu-panel-tag");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const item = subjects[tab.dataset.muSubject];
    if (!item) return;
    tabs.forEach(button => {
      const active = button === tab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    symbol.textContent = item.symbol; label.textContent = item.label; title.textContent = item.title;
    description.textContent = item.description; tag.textContent = item.tag;
  }));
})();
