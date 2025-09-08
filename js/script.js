// Seleciona o botão
const btnDark = document.getElementById("toggle-dark");
btnDark.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Troca o texto do botão
  if (document.body.classList.contains("dark-mode")) {
    btnDark.textContent = "☀️ Light Mode";
  } else {
    btnDark.textContent = "🌙 Dark Mode";
  }
});
