
function catMessage() {
  const messages = [
    "Бажаю тобі чудового дня! 😻",
    "Нехай у житті буде більше котиків! 🐾",
    "Ти сьогодні молодець! ❤️",
    "Мур-мур! Гарного настрою! 🐈"
  ];

  document.getElementById("message").textContent =
    messages[Math.floor(Math.random() * messages.length)];
}
