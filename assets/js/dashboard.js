(function () {
  const totalTools = 13;
  const storageKey = "df-opened-tool-pages";

  function getOpened() {
    try {
      return new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
    } catch {
      return new Set();
    }
  }

  function updateDashboardProgress() {
    const opened = getOpened();
    const fill = document.getElementById("progressFill");
    const label = document.getElementById("progressLabel");
    const pct = Math.round((opened.size / totalTools) * 100);
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${opened.size}/${totalTools}`;

    document.querySelectorAll("[data-tool]").forEach((card) => {
      card.classList.toggle("opened", opened.has(card.dataset.tool));
    });
  }

  document.addEventListener("DOMContentLoaded", updateDashboardProgress);
})();


