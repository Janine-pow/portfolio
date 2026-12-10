// Journey viewers: one big screen, click the screen, the arrows or a step to move through the steps.
for (const viewer of document.querySelectorAll<HTMLElement>(".viewer")) {
  const imgs = [...viewer.querySelectorAll<HTMLImageElement>(".vstage img")];
  const tabs = [...viewer.querySelectorAll<HTMLButtonElement>(".vstep")];
  const count = viewer.querySelector<HTMLElement>(".vcount");
  let current = 0;
  const show = (i: number) => {
    current = (i + imgs.length) % imgs.length;
    imgs.forEach((img, k) => img.classList.toggle("on", k === current));
    tabs.forEach((t, k) => {
      t.classList.toggle("on", k === current);
      if (k === current) t.setAttribute("aria-current", "step");
      else t.removeAttribute("aria-current");
    });
    if (count) count.textContent = `${current + 1} / ${imgs.length}`;
  };
  viewer.querySelector(".vstage")?.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest(".vnav");
    show(btn?.classList.contains("prev") ? current - 1 : current + 1);
  });
  tabs.forEach((t, k) => t.addEventListener("click", () => show(k)));
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(current + 1);
    else if (e.key === "ArrowLeft") show(current - 1);
  });
}

// Role switch: one journey at a time
const sw = document.querySelector<HTMLElement>(".role-switch");
if (sw) {
  const tabs = [...sw.querySelectorAll<HTMLButtonElement>("button")];
  const roles = [...document.querySelectorAll<HTMLElement>(".journeys.switched > .role")];
  tabs.forEach((t, k) => t.addEventListener("click", () => {
    tabs.forEach((x, j) => { x.classList.toggle("on", j === k); x.setAttribute("aria-pressed", String(j === k)); });
    roles.forEach((r, j) => { r.hidden = j !== k; });
  }));
}
