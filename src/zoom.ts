// Click a screenshot or a painting to see it large. Only images shown clearly smaller than their file
// get the zoom.
for (const img of document.querySelectorAll<HTMLImageElement>(".case main img, .gallery img, .chunks img")) {
  if (img.closest(".viewer")) continue; // journey viewers advance on click instead
  const mark = () => {
    if (img.naturalWidth > img.clientWidth * 1.25 && img.naturalWidth >= 500) {
      img.dataset.zoom = "";
      // Reachable with the keyboard too
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", `Enlarge: ${img.alt}`);
    }
  };
  if (img.complete) mark();
  else img.addEventListener("load", mark);

  img.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && "zoom" in img.dataset) {
      e.preventDefault();
      img.click();
    }
  });
  img.addEventListener("click", () => {
    if (!("zoom" in img.dataset)) return;
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", img.alt);
    box.tabIndex = -1;
    const big = new Image();
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.append(big);

    // A slide series (UX Chunks): click the slide, use the arrows or the buttons to step through it.
    const series = img.closest(".chunks")
      ? [...img.closest(".chunks")!.querySelectorAll<HTMLImageElement>("img")]
      : null;
    let index = series ? series.indexOf(img) : 0;
    let counter: HTMLElement | null = null;
    const show = (i: number) => {
      if (!series) return;
      index = (i + series.length) % series.length;
      const s = series[index];
      big.src = s.currentSrc || s.src;
      big.alt = s.alt;
      box.setAttribute("aria-label", s.alt);
      if (counter) counter.textContent = `${index + 1} / ${series.length}`;
    };
    if (series) {
      box.classList.add("series");
      // Slide on top, controls underneath: back on the left, count in the middle, next on the right
      const stage = document.createElement("div");
      stage.className = "lb-stage";
      const nav = document.createElement("div");
      nav.className = "lb-nav";
      stage.append(big, nav);
      box.append(stage);
      stage.addEventListener("click", (e) => e.stopPropagation());
      const button = (cls: string, label: string, text: string, go: () => void, where: HTMLElement = nav) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `lb-btn ${cls}`;
        b.setAttribute("aria-label", label);
        b.textContent = text;
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          go();
        });
        where.append(b);
        return b;
      };
      button("lb-prev", "Previous slide", "←", () => show(index - 1));
      counter = document.createElement("p");
      counter.className = "lb-count";
      counter.setAttribute("aria-live", "polite");
      nav.append(counter);
      button("lb-next", "Next slide", "→", () => show(index + 1));
      button("lb-close", "Close", "×", () => close(), box);
      show(index);
      big.addEventListener("click", (e) => {
        e.stopPropagation();
        show(index + 1);
      });
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (series && e.key === "ArrowRight") show(index + 1);
      if (series && e.key === "ArrowLeft") show(index - 1);
    };
    const close = () => {
      box.classList.remove("open");
      setTimeout(() => box.remove(), 200);
      document.removeEventListener("keydown", onKey);
      (series ? series[index] : img).focus();
    };
    box.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.append(box);
    requestAnimationFrame(() => box.classList.add("open"));
    box.focus();
  });
}
