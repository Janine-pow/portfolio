// Plays small animations once an element scrolls into view: chart bars, matrix dots and a count-up number.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const targets = document.querySelectorAll<HTMLElement | SVGElement>(".chart, .mvp-matrix, .stats, .cycle, .principles, .timeline");
const countUp = (el: HTMLElement) => {
  const to = Number(el.dataset.to || el.textContent);
  if (reduce) { el.textContent = String(to); return; }
  const start = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - start) / 1100);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("in");
      e.target.querySelectorAll<HTMLElement>(".count").forEach(countUp);
      io.unobserve(e.target);
    }
  }, { threshold: 0.4 });
  targets.forEach((el) => {
    el.classList.add("reveal");
    el.querySelectorAll<HTMLElement>(".count").forEach((c) => {
      // Screen readers get the final number right away; the counting digits are only visual.
      const sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = c.dataset.to || c.textContent || "";
      c.after(sr);
      c.setAttribute("aria-hidden", "true");
      c.textContent = "0";
    });
    io.observe(el);
  });
}
