(function () {
  "use strict";

  const view = document.querySelector(".experience-view");
  if (!view) return;

  const items = Array.from(view.querySelectorAll(".timeline > li"));
  const constellation = view.querySelector(".experience-constellation");
  const toggle = view.querySelector('[data-experience-view="constellation"]');
  if (!items.length || !constellation || !toggle) return;

  const sky = constellation.querySelector(".experience-sky");
  const stars = constellation.querySelector(".experience-stars");
  const paths = constellation.querySelectorAll("polyline");
  const select = constellation.querySelector("#experience-milestone");
  const detail = constellation.querySelector(".experience-detail");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const points = items.map((item, index) => {
    const angle = index * 1.25;
    const headings = item.querySelectorAll(".subheading");
    const name = Array.from(headings, (heading) => heading.textContent.trim()).join(" at ");
    const date = item.querySelector(".timeline-heading h5").textContent.trim();
    return {
      x: Math.sin(angle) * 210,
      y: (index - (items.length - 1) / 2) * 36,
      z: Math.cos(angle) * 210,
      name: `${name}, ${date}`,
    };
  });
  let selected = 0;
  let yaw = -0.5;
  let pitch = 0.18;
  let targetYaw = yaw;
  let targetPitch = pitch;
  let camera = { ...points[0] };
  let frame = 0;
  let dragging = null;

  const buttons = points.map((point, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = point.name;
    select.append(option);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "experience-star";
    button.setAttribute("aria-label", `Explore ${point.name}`);
    button.textContent = "✦";
    button.addEventListener("click", () => choose(index));
    stars.append(button);
    return button;
  });

  function draw() {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosX = Math.cos(pitch);
    const sinX = Math.sin(pitch);
    const projected = points.map((point) => {
      const x = point.x - camera.x;
      const y = point.y - camera.y;
      const z = point.z - camera.z;
      const rotatedX = x * cosY + z * sinY;
      const rotatedZ = z * cosY - x * sinY;
      const rotatedY = y * cosX - rotatedZ * sinX;
      const depth = y * sinX + rotatedZ * cosX;
      const scale = 1500 / (1500 - depth);
      return {
        x: Math.max(32, Math.min(768, 400 + rotatedX * scale * 0.8)),
        y: Math.max(32, Math.min(408, 220 + rotatedY * scale * 0.7)),
        depth,
        scale,
      };
    });

    const coordinates = projected.map((point) => `${point.x},${point.y}`).join(" ");
    paths.forEach((path) => path.setAttribute("points", coordinates));
    projected.forEach((point, index) => {
      const button = buttons[index];
      button.style.left = `${point.x / 8}%`;
      button.style.top = `${point.y / 4.4}%`;
      button.style.zIndex = String(Math.round(point.depth + 1000));
      button.style.setProperty("--experience-star-scale", Math.max(0.7, Math.min(1.3, point.scale)));
      button.classList.toggle("experience-star-selected", index === selected);
      button.setAttribute("aria-pressed", String(index === selected));
    });
  }

  function animate() {
    frame = 0;
    const target = points[selected];
    const factor = reducedMotion.matches ? 1 : 0.1;
    yaw += (targetYaw - yaw) * factor;
    pitch += (targetPitch - pitch) * factor;
    for (const axis of ["x", "y", "z"]) {
      camera[axis] += (target[axis] - camera[axis]) * factor;
    }
    draw();
    if (Math.abs(targetYaw - yaw) > 0.001 || Math.abs(targetPitch - pitch) > 0.001 ||
        ["x", "y", "z"].some((axis) => Math.abs(target[axis] - camera[axis]) > 0.1)) {
      frame = requestAnimationFrame(animate);
    }
  }

  function updateScene() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function choose(index) {
    selected = index;
    select.value = String(index);
    detail.replaceChildren(items[index].querySelector(".timeline-panel").cloneNode(true));
    updateScene();
  }

  select.addEventListener("change", () => choose(Number(select.value)));
  constellation.querySelectorAll("[data-orbit]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = Number(button.dataset.orbit);
      targetYaw = direction ? targetYaw + direction * 0.45 : -0.5;
      if (!direction) targetPitch = 0.18;
      updateScene();
    });
  });

  sky.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button") || event.button !== 0) return;
    dragging = { x: event.clientX, y: event.clientY };
    sky.setPointerCapture(event.pointerId);
  });
  sky.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    targetYaw += (event.clientX - dragging.x) * 0.01;
    targetPitch = Math.max(-0.8, Math.min(0.8, targetPitch - (event.clientY - dragging.y) * 0.01));
    dragging = { x: event.clientX, y: event.clientY };
    updateScene();
  });
  sky.addEventListener("pointerup", () => { dragging = null; });
  sky.addEventListener("pointercancel", () => { dragging = null; });

  view.addEventListener("experience-view-change", (event) => {
    constellation.hidden = event.detail !== "constellation";
    if (!constellation.hidden) updateScene();
  });

  choose(0);
  toggle.hidden = false;
  toggle.classList.remove("experience-unavailable");
})();
