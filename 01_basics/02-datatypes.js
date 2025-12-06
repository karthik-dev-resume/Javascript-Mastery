// "use strict" this will treat the js code as newer verion of js

// there are basically 7 data types in JavaScript

// 1. Number - represents both integer and floating-point numbers
let num = 42; // integer

let floatNum = 3.14; // floating-point number

// 2. String - represents a sequence of characters
let str = "Hello, World!";

// 3. Boolean - represents a logical entity and can have two values: true or false
let isJavaScriptFun = true;

// 4. Undefined - represents a variable that has been declared but not assigned a value
let undef;

// 5. Null - represents the intentional absence of any object value
let emptyValue = null;

// 6. Symbol - represents a unique identifier
let sym = Symbol("uniqueIdentifier");

// eg: let a = Symbol('123')

// 8. bigint - represents whole numbers larger than 2^53 - 1
let bigIntNum = 9007199254741991n; // 'n' at the end denotes a BigInt

// Non primitve data type

// 7. Object - represents a collection of key-value pairs
let obj = {
  name: "Alice",
  age: 25,
  isStudent: false,
};

// 8. array - a special type of object used to store ordered collections
let arr = [1, 2, 3, 4, 5];

// 9. function - a block of code designed to perform a particular task
function greet() {
  console.log("Hello!");
}

// To check the data type of a variable, we can use the typeof operator
console.log(typeof num); // "number"
console.log(typeof str); // "string"
console.log(typeof isJavaScriptFun); // "boolean"
console.log(typeof undef); // "undefined"
console.log(typeof emptyValue); // "object" (this is a known quirk in JavaScript)
console.log(typeof sym); // "symbol"
console.log(typeof obj); // "object"
console.log(typeof arr);// object
