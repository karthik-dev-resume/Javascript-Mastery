const allButtons = document.querySelectorAll(".button");
const body = document.querySelector("body");
console.log("allButtons", allButtons);

allButtons.forEach((item) => {
  item.addEventListener("click", (e) => {
    console.log("hiuiu", e.target.id);
    body.style.backgroundColor = e.target.id;
  });
});
