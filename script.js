const menu=document.querySelector('.menu');
const nav=document.querySelector('.topbar nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:0.12});revealItems.forEach(item=>observer.observe(item));}else{revealItems.forEach(item=>item.classList.add('visible'));}
// PROJECT F — INTERACTIVE ENERGY CORE

(() => {
  const core = document.getElementById("floatingF");

  if (!core || core.dataset.energyInstalled) return;
  core.dataset.energyInstalled = "true";

  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let moved = false;
  let dragging = false;

  let offsetX = 0;
  let offsetY = 0;

  core.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;

    dragging = true;
    moved = false;

    startX = e.clientX;
    startY = e.clientY;

    lastX = startX;
    lastY = startY;

    core.classList.add("f-active");

    if (core.setPointerCapture) {
      core.setPointerCapture(e.pointerId);
    }
  });

  core.addEventListener("pointermove", (e) => {
    if (!dragging) return;

    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;

    if (
      Math.abs(e.clientX - startX) > 5 ||
      Math.abs(e.clientY - startY) > 5
    ) {
      moved = true;
    }

    if (moved) {
      offsetX += dx;
      offsetY += dy;

      core.style.setProperty("--f-x", offsetX + "px");
      core.style.setProperty("--f-y", offsetY + "px");

      const rotation = Math.max(-25, Math.min(25, dx * 1.5));

      core.style.setProperty(
        "--f-rotation",
        rotation + "deg"
      );
    }

    lastX = e.clientX;
    lastY = e.clientY;
  });

  function release(e) {
    if (!dragging) return;

    dragging = false;
    core.classList.remove("f-active");

    if (!moved) {
      burst();
    }

    core.style.setProperty("--f-rotation", "0deg");
  }

  core.addEventListener("pointerup", release);
  core.addEventListener("pointercancel", release);

  function burst() {
    core.classList.remove("f-burst");

    void core.offsetWidth;

    core.classList.add("f-burst");

    const rect = core.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 18; i++) {
      const particle = document.createElement("div");

      particle.className = "f-energy-particle";

      particle.style.left = centerX + "px";
      particle.style.top = centerY + "px";

      document.body.appendChild(particle);

      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 100;

      particle.animate(
        [
          {
            transform: "translate(0, 0)",
            opacity: 1
          },
          {
            transform:
              `translate(
                ${Math.cos(angle) * distance}px,
                ${Math.sin(angle) * distance}px
              )`,
            opacity: 0
          }
        ],
        {
          duration: 750,
          easing: "ease-out"
        }
      );

      setTimeout(() => particle.remove(), 800);
    }
  }

  core.addEventListener("animationend", (e) => {
    if (e.animationName === "f-energy-burst") {
      core.classList.remove("f-burst");
    }
  });
})();
