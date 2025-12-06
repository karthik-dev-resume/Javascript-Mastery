const button = document.querySelector("#clock");
const addTimeDate = document.querySelector("# timeslot");
console.log("clock", clock);

button.addEventListener("click", (e) => {});

setInterval(() => {
  const date = new Date();
  const newTime = date.toLocaleString();
  addTimeDate.innerHTML = newTime;
}, 1000);
