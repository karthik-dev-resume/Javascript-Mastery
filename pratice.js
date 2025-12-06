const fruits = ["apple", "banana", "oranage", ["kiwi", "pass"]];

const shallowCpy = [...fruits];
// shallowCpy[3].push("dragonfruit");
// console.log("fruits", fruits);
// console.log("shallowCpy", shallowCpy);

shallowCpy[3].push("dragonfruit");
const deepCpy = JSON.parse(JSON.stringify(fruits));
console.log("fruits", fruits);
console.log("deepCpy", deepCpy);

// fruits[("apple", "banana", "oranage", ["kiwi", "pass"])];
// shallowCpy[("apple", "banana", "oranage", ["kiwi", "pass"])];
