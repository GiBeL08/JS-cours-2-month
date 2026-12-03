const inputINN = document.getElementById("input");
const age = document.getElementById("age");
const button = document.getElementById("button");
const cardColor = document.getElementById("card");

inputINN.addEventListener("input", () => {
  if (inputINN.value.length === 14) {
    button.hidden = false;
  } else {
    button.hidden = true;
    cardColor.removeAttribute("color");
    age.textContent = "0";
  }
});

button.addEventListener("click", () => {
  const birthYear = Number(inputINN.value.slice(5, 9));
  const userAge = new Date().getFullYear() - birthYear;

  if (inputINN.value[0] === "0") {
    cardColor.setAttribute("color", "company");
    age.textContent = "";
  } else if (inputINN.value[0] === "1") {
    cardColor.setAttribute("color", "woman");
    age.textContent = userAge;
  } else if (inputINN.value[0] === "2") {
    cardColor.setAttribute("color", "man");
    age.textContent = userAge;
  }
});
