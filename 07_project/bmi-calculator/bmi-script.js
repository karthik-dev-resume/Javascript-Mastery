const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // basically in form , on submit it reloads the page , its default behaviour is it . so prevent that we are using e.prevent.defualt
  const weight = document.getElementById("weight-input").value;
  const height = document.getElementById("height-input").value;
  const heightInM = height / 100;

  const BMI = weight / (heightInM * heightInM);

  const container = document.querySelector("#results");

  const createNewH1 = document.createElement("h1");

  if (BMI > 18.6 && BMI < 24.9) {
    container.innerHTML = `Congrats. you are in a normal zone with BMI ${BMI.toFixed(
      1
    )}`;
  } else if (BMI < 18.6) {
    container.innerHTML = `Damm. you are in a under weight zone with BMI ${BMI.toFixed(
      1
    )}`;
  } else if (BMI > 24.9) {
    container.innerHTML = `Oops. you are in a over weight zone with BMI ${BMI.toFixed(
      1
    )}`;
  } else if (BMI === null || undefined) {
    container.innerHTML = `please enter the value`;
  }

  //   container.appendChild(createNewH1); -- this will add the new element into the dom
  //   console.log("heightValue", heightValue);
  //   console.log("weightValue", weightValue);
});
