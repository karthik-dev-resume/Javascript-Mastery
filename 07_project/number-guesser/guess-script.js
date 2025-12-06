const form = document.querySelector("#form");
const lowOrHi = document.querySelector(".lowOrHi");
const lastResult = document.querySelector(".lastResult");
const guesses = document.querySelector(".guesses");

const randomNumber = Math.floor(Math.random() * 10 + 1);
console.log("randomNumber", typeof randomNumber);
let givenInputs = [];
let maxAttempts = 10;
let numberOfAttempts = 0;

console.log("numberOfAttempts,", numberOfAttempts);

let canPlay = true;

const validateChances = (remaining) => {
  if (remaining <= 0) {
    givenInputs = [];
    maxAttempts = 10;
    numberOfAttempts = 0;
    lowOrHi.innerHTML = `<span>betterLucknextTime the correct anwer is ${randomNumber}`;
  }
};
const congratsAndRestart = () => {
  givenInputs = [];
  maxAttempts = 10;
  numberOfAttempts = 0;
};

const validateGuess = (inputValue) => {
  numberOfAttempts++;

  if (inputValue === randomNumber) {
    lowOrHi.innerHTML = `<span>the guessed number ${inputValue} is correct !!!! </span>`;
    congratsAndRestart();
  } else {
    lowOrHi.innerHTML = `<span>the guessed number ${inputValue} is wrong !!!! </span>`;
    givenInputs.push(inputValue);
    lastResult.innerHTML =
      maxAttempts - numberOfAttempts >= 0 ? maxAttempts - numberOfAttempts : 0;
    guesses.innerHTML = givenInputs.join(",");
    guesses.style.backgroundColor = "#ffffff";
    guesses.style.color = "red";
    guesses.style.padding = "8px";
  }

  validateChances(maxAttempts - numberOfAttempts);
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputValue = document.getElementById("number-input").value;

  validateGuess(Number(inputValue));
});
