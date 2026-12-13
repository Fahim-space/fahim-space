/* PROJECT F — INTERACTIVE ENERGY CORE */
(() => {
  const core = document.getElementById("floatingF");
  if (!core || core.dataset.energyInstalled) return;
  core.dataset.energyInstalled = "true";
  let startX=0, startY=0, lastX=0, lastY=0, moved=false, dragging=false;
  let offsetX=0, offsetY=0;

  core.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging=true; moved=false; startX=lastX=e.clientX; startY=lastY=e.clientY;
    core.classList.add("f-active");
    if (core.setPointerCapture) core.setPointerCapture(e.pointerId);
  });
  core.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx=e.clientX-lastX, dy=e.clientY-lastY;
    if (Math.abs(e.clientX-startX)>5 || Math.abs(e.clientY-startY)>5) moved=true;
    if (moved) {
      offsetX+=dx; offsetY+=dy;
      core.style.setProperty("--f-x",offsetX+"px");
      core.style.setProperty("--f-y",offsetY+"px");
      const rotation=Math.max(-25,Math.min(25,dx*1.5));
      core.style.setProperty("--f-rotation",rotation+"deg");
    }
    lastX=e.clientX; lastY=e.clientY;
  });
  function release() {
    if (!dragging) return;
    dragging=false; core.classList.remove("f-active");
    if (!moved) burst();
    core.style.setProperty("--f-rotation","0deg");
  }
  core.addEventListener("pointerup",release);
  core.addEventListener("pointercancel",release);

  function burst() {
    core.classList.remove("f-burst"); void core.offsetWidth; core.classList.add("f-burst");
    const rect=core.getBoundingClientRect(), cx=rect.left+rect.width/2, cy=rect.top+rect.height/2;
    for(let i=0;i<18;i++) {
      const p=document.createElement("div"); p.className="f-energy-particle";
      p.style.left=cx+"px"; p.style.top=cy+"px"; document.body.appendChild(p);
      const angle=Math.random()*Math.PI*2, dist=40+Math.random()*100;
      p.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px)`,opacity:0}],{duration:750,easing:"ease-out"});
      setTimeout(()=>p.remove(),800);
    }
  }
  core.addEventListener("animationend",e=>{ if(e.animationName==="f-energy-burst") core.classList.remove("f-burst"); });
})();
