// const BtnEl = document.querySelector("#btn");
// const LightEl = document.querySelector("#light-btn");

// console.log(LightEl);

// function toggleMode() {
//   document.body.classList.toggle("dark-mode");
//   BtnEl.classList.toggle("hidden");
//   LightEl.classList.toggle("hidden");
// }

// BtnEl.addEventListener("click", () => toggleMode());

// LightEl.addEventListener("click", () => toggleMode());
const BtnEl = document.querySelector("#btn");
const LightEl = document.querySelector("#light-btn");

function toggleMode() {
  document.body.classList.toggle("dark-mode");
  BtnEl.classList.toggle("hidden");
  LightEl.classList.toggle("hidden");
}

BtnEl.addEventListener("click", toggleMode);
LightEl.addEventListener("click", toggleMode);
