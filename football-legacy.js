/* PROJECT F — STAGE 5: SPORTING CHAPTER SWITCHER */
(() => {
  const root = document.getElementById("football-legacy");
  if (!root) return;
  const chapters = {
    futsal:{
      tag:"MEDICAL COLLEGE FUTSAL",season:"THE CHAMPIONS' CHAPTER",trophy:"🏆",
      stat:"2×",statTail:"CHAMPIONS",label:"CHAMPIONSHIP RECORD",
      copy:"Two-time champions. Earned through teamwork, discipline and relentless hustle.",
      team:"GMC 16 • SICS TEEN",motto:"HEALING & HUSTLE"
    },
    cricket:{
      tag:"S-7 LEAGUE CRICKET",season:"SUMMER 2019",trophy:"🏏",
      stat:"2019",statTail:"CHAMPIONS",label:"TITLE SEASON",
      copy:"A championship season with FAHIM. Different universities, scattered teammates, one unforgettable memory.",
      team:"FAHIM • S-7 LEAGUE",motto:"CHAMPIONS // 2019"
    }
  };
  const tabs = root.querySelectorAll("[data-fl-chapter]");
  const fields = {
    tag:root.querySelector("#fl-tag"),season:root.querySelector("#fl-season"),
    trophy:root.querySelector("#fl-trophy"),stat:root.querySelector("#fl-stat"),
    label:root.querySelector("#fl-stat-label"),copy:root.querySelector("#fl-copy"),
    team:root.querySelector("#fl-team"),motto:root.querySelector("#fl-motto")
  };
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const chapter = chapters[tab.dataset.flChapter];
    if (!chapter) return;
    tabs.forEach(button => {
      const active = button === tab;
      button.classList.toggle("is-active",active);
      button.setAttribute("aria-selected",String(active));
    });
    fields.tag.textContent=chapter.tag;
    fields.season.textContent=chapter.season;
    fields.trophy.textContent=chapter.trophy;
    fields.stat.textContent=chapter.stat+" ";
    const tail=document.createElement("span");
    tail.textContent=chapter.statTail;
    fields.stat.appendChild(tail);
    fields.label.textContent=chapter.label;
    fields.copy.textContent=chapter.copy;
    fields.team.textContent=chapter.team;
    fields.motto.textContent=chapter.motto;
  }));
})();
