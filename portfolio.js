function hideShow() {
  const main = document.getElementById("main");
  const btn = document.getElementById("toggleBtn");

  main.classList.toggle("hidden");

  btn.textContent = main.classList.contains("hidden") ? "Show" : "Hide";
}