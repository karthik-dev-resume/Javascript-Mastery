// Javascript Numbers

// let gstValue = 18.6899;
// let currency = 1000000;

// console.log(gstValue.toFixed(2)); // toFixed() method to format number to fixed decimal places
// console.log(gstValue.toPrecision(3)); // toPrecision() method to format number to specified precision type willbe string
// console.log(typeof currency.toLocaleString("en-IN")); // toLocaleString() method to format number as currency type will be string

// javascript Math Object

let randomNum = 7.8;
const arrayNumber = [3, 5, 1, 1, 2, 10, 4, 6, 9];

// console.log(Math.round(randomNum)); // Math.round() method to round number to nearest integer
// console.log(Math.floor(randomNum)); // Math.floor() method to round number down to nearest integer
// console.log(Math.ceil(randomNum)); // Math.ceil() method to round number up to nearest integer\
// console.log(Math.min(2, 3, 4)); // Math.min() method to find the minimum number in an array
// console.log(Math.max(...arrayNumber)); // Math.max() method to find the maximum number in an array
// console.log(Math.random()); // Math.random() method to generate a random number between 0 and 1
// console.log(Math.random() * 10); // generate a random number between 0 and 10

// eg : generate a random integer between 1 and 6

const min = 1;
const max = 6;

const numberBetween1and6 = Math.floor(Math.random() * (max - min + 1)) + min; // generates a random number between 1 and 6

console.log("numberBetween1and6", numberBetween1and6);
