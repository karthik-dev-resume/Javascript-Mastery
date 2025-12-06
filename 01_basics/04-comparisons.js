// comparisons.js

// Comparison Operators in JavaScript
let a = 10;
let b = "10";
let c = 20;

// 1. Equality (==) - checks if values are equal (type coercion occurs)
console.log(a == b); // true
console.log(a == c); // false
// 2. Strict Equality (===) - checks if values and types are equal (no type coercion)
console.log(a === b); // false
console.log(a === 10); // true
// 3. Inequality (!=) - checks if values are not equal (type coercion occurs)
console.log(a != b); // false
console.log(a != c); // true
// 4. Strict Inequality (!==) - checks if values and types are not equal (no type coercion)
console.log(a !== b); // true
console.log(a !== 10); // false
// 5. Greater Than (>) - checks if left value is greater than right value
console.log(c > a); // true
console.log(a > b); // false
// 6. Greater Than or Equal To (>=) - checks if left value is greater than or equal to right value
console.log(c >= a); // true
console.log(a >= b); // true
// 7. Less Than (<) - checks if left value is less than right value
console.log(a < c); // true
console.log(c < b); // false
// 8. Less Than or Equal To (<=) - checks if left value is less than or equal to right value
console.log(a <= c); // true
console.log(c <= b); // false
// Note on Type Coercion:
// In JavaScript, when using non-strict equality (==) and inequality (!=) operators, type coercion occurs. This means that JavaScript will attempt to convert the values to a common type before making the comparison. This can lead to unexpected results, so it's generally recommended to use strict equality (===) and strict inequality (!==) to avoid type coercion issues.

// make a note

console.log(null > 0); /// false  // converstion operator converts null to number
console.log(null >= 0); /// true   // converstion operator converts null to number
console.log(null == 0); /// false  // no conversion happens

console.log(undefined > 0); /// false  // converstion operator converts undefined to NaN
console.log(undefined < 0); /// false  // converstion operator converts undefined to NaN
console.log(undefined == 0); /// false  // no conversion happens
