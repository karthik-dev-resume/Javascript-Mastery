// Conversion operations in JavaScript

let goal = 33;

// type coercion : automatic conversion done by js engine

// String() is built i  global function
// Convert number to string
// console.log("Number to String:", String(goal)); // "33"
// console.log("Number to String (using toString):", goal.toString()); // "33" here toString is a method of number object
// console.log("Number to String (using concatenation):", goal + ""); // "33"

// Convert string to number

let strGoal = "44";

// console.log("String to Number:", Number(strGoal)); // 44
// console.log("String to Number (using parseInt):", parseInt(strGoal)); // 44
// console.log("String to Number (using unary plus):", +strGoal); // 44 /// imp
// console.log("String to Number (using multiplication):", strGoal * 1); // 44
// console.log("String to Number (using subtraction):", strGoal - 0); // 44
// console.log("String to Number (using division):", strGoal / 1); // 44
// console.log("String to Number (using parseFloat):", parseFloat(strGoal)); // 44
// Note: parseInt and parseFloat are useful when the string contains non-numeric characters

// Convert boolean to number

let isTrue = "true";

// console.log("Boolean to Number (true):", Number(true)); // 1
// console.log("Boolean to Number (false):", Number(false)); // 0
// console.log("Boolean to Number (using unary plus):", +true); // 1
// console.log("Boolean to Number (using multiplication):", true * 1); // 1
// console.log("Boolean to Number (using subtraction):", true - 0); // 1
// console.log("Boolean to Number (using division):", true / 1); // 1
// console.log("Boolean to Number (using unary plus):", +false); // 0
// console.log("Boolean to Number (using multiplication):", false * 1); // 0
// console.log("Boolean to Number (using subtraction):", false - 0); // 0
// console.log("Boolean to Number (using division):", false / 1); // 0
// console.log("String to Number (non-numeric string):", Boolean(isTrue)); // true
// console.log("String to Number (empty string):", Boolean("")); // false

// note:
// "true" -> true
// "false" -> true
// "" -> false
// " " -> true
// "0" -> true
// "1" -> true

// so if you are dealing with strings converisons to boolean , only "" will be false , reset everythung will be true

// Convert boolean to string

// console.log("Boolean to String (true):", String(true)); // "true"
// console.log("Boolean to String (false):", String(false)); // "false"
// console.log("Boolean to String (using concatenation):", true + ""); // "true"
// console.log("Boolean to String (using concatenation):", false + ""); // "false"

// Convert null to number and string

// console.log("Null to Number:", Number(null)); // 0
// console.log("Null to String:", String(null)); // "null"
// console.log("Null to Boolean:", Boolean(null)); // false

// Convert undefined to number and string

// console.log("Undefined to Number:", Number(undefined)); // NaN
// console.log("Undefined to String:", String(undefined)); // "undefined"
// console.log("Undefined to Boolean:", Boolean(undefined)); // false

// Note: NaN is not a number , it's a special value that represents an invalid number buyt its type is number

//************ operations ************* */

let a = "a";
let b = 10;
let c = 1;

// RULE : WHEN STRING WITH IS ADDED , IT BECOMES STRING ,  WHEN STRING WITH ONLY NUMBER IS SUB / ,ULTIPED OF DVIVDED IT CONVERRTS INTO  NUMBER AND PROCCEED

// when addition happens with a string , everything is converted to string and concatenated
// when subtraction , multiplication , division happens with a string , everything is converted to number and then operation is performed
// when mixed operations happen , operations are performed from left to right
// when string is involved in addition , concatenation happens and sting - to - number conversion happens in subtraction
// when string is character , when it is subtracted / multiplied / divided , it results in NaN

console.log("a + b =", a + b + c); // "510" (string concatenation)
console.log("a - b =", b + c - a); // NaN (number conversion, results in NaN)
console.log("a * b =", b * a); // NaN (number conversion, results in NaN)
console.log("a / b =", b / a); // NaN (number conversion, results in NaN)

//POSTFIX AND PREFIX OPERATORS

let x = 1;
const y = x++;

console.log("Postfix Operator:", y, x);
// 1, 2;

let m = 1;
const n = ++m;
console.log("Prefix Operator:", n, m);
// 2, 2;
// In postfix, the value is returned first, then incremented
// In prefix, the value is incremented first, then returned

// x is initially 1.
// y = x++ → post-increment:
// First, use the current value of x in the assignment → y = 1.
// Then, increment x → x = 2.

// m is initially 1.
// n = ++m → pre-increment:
// First, increment m → m = 2.
// Then, use the new value of m in the assignment → n = 2.
// This distinction is important when the increment operation is part of a larger expression.
