// A small dog walks into the gallery, hops onto the bench and looks up at the paintings.
// Without JS or with reduced motion it simply sits on the bench.
const dog = document.querySelector<HTMLElement>(".dog");
const bench = document.querySelector<HTMLElement>(".bench");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (dog && bench && !reduce && "IntersectionObserver" in window) {
  dog.classList.add("wait");
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    dog.classList.replace("wait", "go");
    io.disconnect();
  }, { threshold: 1 });
  io.observe(bench);
}
export {};
