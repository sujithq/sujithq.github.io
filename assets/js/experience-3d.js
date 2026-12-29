(function () {
  "use strict";

  const view = document.querySelector(".experience-view");
  if (!view) return;

  const items = Array.from(view.querySelectorAll(".timeline > li"));
  if (!items.length) return;

  const toggle = view.querySelector(".experience-toggle");
  const nav = view.querySelector(".experience-nav");
  const status = view.querySelector(".experience-status");
  const viewButtons = toggle.querySelectorAll("[data-experience-view]");
  const stepButtons = nav.querySelectorAll("[data-experience-step]");
  let current = 0;

  const is3d = () => view.classList.contains("experience-3d");

  function render() {
    const enabled = is3d();

    items.forEach((item, index) => {
      const depth = index - current;
      item.style.setProperty("--experience-depth", depth);
      item.classList.toggle("experience-current", enabled && depth === 0);
      item.classList.toggle("experience-passed", enabled && depth < 0);
      item.classList.toggle("experience-distant", enabled && depth > 4);
      // Only the panel is inert, so the card itself can still be clicked.
      item.querySelector(".timeline-panel").inert = enabled && depth !== 0;
    });

    // The disabled attribute would drop keyboard focus at either end.
    stepButtons.forEach((button) => {
      const target = current + Number(button.dataset.experienceStep);
      const atEnd = target < 0 || target >= items.length;
      button.classList.toggle("disabled", atEnd);
      button.setAttribute("aria-disabled", String(atEnd));
    });

    status.textContent = enabled ? `${current + 1} of ${items.length}` : "";
    if (enabled) {
      const details = document.createElement("span");
      details.className = "visually-hidden";
      details.textContent = Array.from(items[current].querySelectorAll(".subheading"), (line) => `, ${line.textContent.trim()}`).join("");
      status.append(details);
    }
  }

  function goTo(index) {
    current = Math.min(Math.max(index, 0), items.length - 1);
    render();
  }

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      view.classList.toggle("experience-3d", button.dataset.experienceView === "3d");
      view.classList.toggle("experience-constellation-active", button.dataset.experienceView === "constellation");
      view.dispatchEvent(new CustomEvent("experience-view-change", { detail: button.dataset.experienceView }));
      nav.hidden = !is3d();
      viewButtons.forEach((other) => {
        other.classList.toggle("active", other === button);
        other.setAttribute("aria-pressed", String(other === button));
      });
      render();
    });
  });

  stepButtons.forEach((button) => {
    button.addEventListener("click", () => goTo(current + Number(button.dataset.experienceStep)));
  });

  items.forEach((item, index) => {
    item.addEventListener("click", () => {
      if (is3d() && index !== current) goTo(index);
    });
  });

  view.addEventListener("keydown", (event) => {
    if (!is3d() || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(current + (event.key === "ArrowRight" ? 1 : -1));
  });

  toggle.hidden = false;
})();
