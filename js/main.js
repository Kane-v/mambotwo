/* Mambo Two */
(function () {
  "use strict";

  // Fill this in to show the email buttons on both pages.
  const EMAIL = "";   // e.g. "hello@yourdomain.com"

  if (EMAIL) {
    document.querySelectorAll("[data-mail]").forEach((a) => {
      a.href = "mailto:" + EMAIL;
      a.textContent = EMAIL;
      a.hidden = false;
    });
  }

  /* ---------- Stock sync demo (home page) ---------- */
  const rig = document.getElementById("rig");
  if (!rig) return;

  const START = 12;
  const SYNC_MS = 260;   // the other channels follow a moment after the one that sold
  const units = [...rig.querySelectorAll(".unit")];
  const log = document.getElementById("log");
  let stock = START;

  function write(text) {
    const li = document.createElement("li");
    li.textContent = text;
    log.prepend(li);
    while (log.children.length > 3) log.lastElementChild.remove();
  }

  function show(unit, value) {
    const screen = unit.querySelector(".screen");
    screen.textContent = value;
    screen.classList.add("tick");
    requestAnimationFrame(() => requestAnimationFrame(() => screen.classList.remove("tick")));
  }

  // stock is the single source of truth: every screen and button is drawn from it
  function sync(first) {
    units.forEach((u) => {
      const key = u.querySelector(".key");
      key.disabled = stock === 0;
      key.textContent = stock === 0 ? "Sold out" : "Sell one";
      if (u === first) show(u, stock);
      else setTimeout(() => show(u, stock), first ? SYNC_MS : 0);
    });
  }

  units.forEach((unit) => {
    unit.querySelector(".key").addEventListener("click", () => {
      if (stock === 0) return;
      stock -= 1;
      sync(unit);
      write(stock === 0 ? `${unit.dataset.channel} sold the last one` : `${unit.dataset.channel} -1, all at ${stock}`);
    });
  });

  document.getElementById("restock").addEventListener("click", () => {
    stock = START;
    sync(null);
    write(`Restocked, all at ${stock}`);
  });
})();
