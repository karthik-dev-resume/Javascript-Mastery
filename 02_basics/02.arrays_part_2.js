// array part 2 in JavaScript

const fruits = ["apple", "banana", "orange", "mango"];
const vegetables = ["carrot", "broccoli", "spinach"];

// fruits.push(...vegetables);

// console.log("fruits after push", fruits); // fruits after push [ 'apple', 'banana', 'orange', 'mango', 'carrot', 'broccoli', 'spinach' ]

// here push modifies the existing array by adding elements to the end of the array

// const newFruitsAndVeggies = fruits.concat(vegetables);

// console.log("newFruitsAndVeggies", newFruitsAndVeggies); // newFruitsAndVeggies [ 'apple', 'banana', 'orange', 'mango', 'carrot', 'broccoli', 'spinach' ]

// here concat creates a new array by combining two arrays without modifying the original arrays

// Note: spread operator (...) is used to spread the elements of an array into individual elements

console.log(Array.isArray("fruits")); // false
console.log(Array.from("karthik shetty".replace(/\s/g, ""))); // [ 'k', 'a', 'r', 't', 'h', 'i', 'k', ' ', 's', 'h', 'e', 't', 't', 'y' ]
console.log(Array.from({ name: "karthik" })); // []  important interview
const a = 100;
const b = 200;
const c = 300;

const numbersArray = Array.of(a, b, c);
console.log("numbersArray", numbersArray); // numbersArray [ 100, 200, 300 ]

const nesteDArray = [
  [1, 2, 3, [2, 4, 5]],
  [4, [3, 4, 5], 6],
  [7, 8, 9],
];

const flat = nesteDArray.flat(Infinity); // flatten the nested array completely inifinty is nothimh but deptth
console.log("flat", flat); // flat [ 1, 2, 3, 2, 4, 5, 4, 3, 4, 5, 6, 7, 8, 9 ]

const complexArray = [
  [1, [234, 373], 3, [2, 4, 5]],
  [4, [3, 4, 5], 6],
  [7, 8, 9],
];
