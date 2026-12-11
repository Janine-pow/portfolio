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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const close = () => {
      box.classList.remove("open");
      setTimeout(() => box.remove(), 200);
      document.removeEventListener("keydown", onKey);
      img.focus();
    };
    box.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.append(box);
    requestAnimationFrame(() => box.classList.add("open"));
    box.focus();
  });
}
