/* PROJECT F — STAGE 3 COMMAND CENTER CLOCK */
(() => {
  const clock = document.getElementById("cc-clock");
  const date = document.getElementById("cc-date");
  if (!clock || !date) return;

  const updateClock = () => {
    const now = new Date();
    clock.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(now);
    date.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "short", day: "2-digit", month: "short", year: "numeric"
    }).format(now);
  };

  updateClock();
  window.setInterval(updateClock, 1000);
})();
