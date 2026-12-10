// Two designs of the same site: "clean" (white, quiet; the default) and "colorful" (the retro sunset).
// The choice is a class on <html>, set before the first paint by the small inline script in each
// page's <head>; this module adds the switch in the corner and remembers the choice for the next page.
type Design = "colorful" | "clean";

// The Colorful design is parked for now (see BACKLOG.md): the site always shows Clean and the switch is hidden.
// Set this to true, and restore the inline script in each page's <head>, to bring it back.
const COLORFUL_ENABLED = false;

const root = document.documentElement;
const current = (): Design => (root.classList.contains("clean") ? "clean" : "colorful");

function apply(design: Design) {
  root.classList.toggle("clean", design === "clean");
  try {
    localStorage.setItem("design", design);
  } catch {
    // Private mode: the choice just isn't remembered.
  }
  for (const b of switcher.querySelectorAll<HTMLButtonElement>("button")) {
    b.setAttribute("aria-pressed", String(b.dataset.design === design));
  }
}

const switcher = document.createElement("div");
switcher.className = "design-switch";
switcher.setAttribute("role", "group");
switcher.setAttribute("aria-label", "Design");
for (const [design, label] of [["colorful", "Colorful"], ["clean", "Clean"]] as const) {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.design = design;
  b.textContent = label;
  b.addEventListener("click", () => apply(design));
  switcher.append(b);
}
if (COLORFUL_ENABLED) {
  document.body.append(switcher);
  apply(current());
} else {
  root.classList.add("clean");
  try {
    localStorage.removeItem("design");
  } catch {
    // ignore
  }
}
