let count = 0;
let energy = 200;

const countSpan = document.getElementById("count");
const button = document.getElementById("addButton");
const hamsterContainer = document.querySelector(".humster_container");
const energySpan = document.getElementById("energyCount");

button.addEventListener("click", () => {
  if (energy >= 5) {
    energy -= 5;
    count += 5;

    energySpan.textContent = energy;
    countSpan.textContent = count;

    if (count >= 100) {
      hamsterContainer.setAttribute("level", "3");
      document.documentElement.style.setProperty(
        "--border",
        "var(--lvl3-border)",
      );
    } else if (count >= 50) {
      hamsterContainer.setAttribute("level", "2");
      document.documentElement.style.setProperty(
        "--border",
        "var(--lvl2-border)",
      );
    } else {
      hamsterContainer.setAttribute("level", "1");
      document.documentElement.style.setProperty(
        "--border",
        "var(--lvl1-border)",
      );
    }
  } else {
    alert("Энергия закончилась!");
  }
});
