//for of loop

// for of loop is array specific loop

const arrayNum = [1, 2, 3, 4, 5];
const sentence = "My name is karthik!";
// for (const element of object) {
// } -- basic syntax

for (const num of sentence) {
  console.log(num);
}

// for (const num of sentence) {
//   if (num === " ") {
//     break;
//   }
//   console.log(num);
// }

// maps
const countries = new Map();
countries.set("In", "India");
countries.set("Fr", "France");
countries.set("Uk", "United Kingdom");

// for (const [key, value] of countries) {
//   console.log(`the key of country ${value} is ${key}`);
// }
