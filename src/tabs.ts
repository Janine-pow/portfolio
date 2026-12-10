// Accessible tabs: click or use the arrow keys to switch panels.
for (const box of document.querySelectorAll<HTMLElement>(".tabs")) {
  const tabs = [...box.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...box.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const select = (k: number, focus = false) => {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(j === k));
      t.tabIndex = j === k ? 0 : -1;
    });
    panels.forEach((p, j) => { p.hidden = j !== k; });
    if (focus) tabs[k].focus();
  };
  tabs.forEach((t, k) => {
    t.addEventListener("click", () => select(k));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") select((k + 1) % tabs.length, true);
      if (e.key === "ArrowLeft") select((k - 1 + tabs.length) % tabs.length, true);
    });
  });
}
