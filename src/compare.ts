// Dark/light comparison: the range input sets how much of the dark image shows from the left.
for (const box of document.querySelectorAll<HTMLElement>(".compare")) {
  const range = box.querySelector<HTMLInputElement>("input[type=range]");
  if (!range) continue;
  const update = () => box.style.setProperty("--pos", `${range.value}%`);
  range.addEventListener("input", update);
  update();
}
