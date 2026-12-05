const inputINN = document.getElementById("input");
const age = document.getElementById("age");
const button = document.getElementById("button");
const cardColor = document.getElementById("card");
const photo = document.getElementById("photo");

inputINN.addEventListener("input", () => {
  if (inputINN.value.length === 14) {
    button.hidden = false;
  } else {
    button.hidden = true;
    cardColor.removeAttribute("color");
    age.textContent = "0";
    photo.src = "https://cdn-icons-png.flaticon.com/512/25/25400.png";
  }
});

button.addEventListener("click", () => {
  const birthYear = Number(inputINN.value.slice(5, 9));
  const userAge = new Date().getFullYear() - birthYear;

  if (inputINN.value[0] === "0") {
    cardColor.setAttribute("color", "company");
    age.textContent = "";
    photo.src =
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8p6nh27RlubQIpXORUFGPsjC0n1G5Iu4YGPT8N11aVA&s=10";
  } else if (inputINN.value[0] === "1") {
    cardColor.setAttribute("color", "woman");
    age.textContent = userAge;
    photo.src =
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR83PeRbJSGlDlXsozrr3_TPWQ7mVsq4PKx2ADVpw1IfQ&s=10";
  } else if (inputINN.value[0] === "2") {
    cardColor.setAttribute("color", "man");
    age.textContent = userAge;
    photo.src =
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMKhij2wP-fO3aSWtpbKY8uacv7vzLu1msr-Sf1N4Fxw&s=10";
  }
});
