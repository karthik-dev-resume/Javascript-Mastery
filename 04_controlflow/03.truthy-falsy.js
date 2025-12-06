// the truth band falsy value are pre assumed values in javascript

const email = "karthik@Gmail.com"; // true ,
const name = " "; // true ,
const role = []; // true

const emptyObj = {};
if (Object.keys(emptyObj).length === 0) {
  console.log("hi");
}

// if (role) {
//   console.log(`the email is`);
// } else {
//   console.log(`the name is not equal`);
// }

// list of truthy and falsy value

// falsy value
// false, 0 , -0 ,BigInt 0n, "", null, undefined, nan

//truthy value
// true , 1 , " ",  "0", [],{},function(){},

// nullish coalescing operation : ?? ( null || undefined)

// let value = true;
// value = null ?? 10;
// console.log("value", value);

// || (Logical OR)

// Returns the first truthy value.

// Truthy values include:
// true, non-empty strings, non-zero numbers, objects, arrays, etc.

0 || 5; // 5
"" || "hi"; // "hi"
null || "ok"; // "ok"

// ?? (Nullish Coalescing)

// Returns the first value that is NOT null or undefined.

// Only null and undefined trigger the fallback.
// 0, "", false, and NaN do not.

0 ?? 5; // 0
"" ?? "hi"; // ""
false ?? true; // false
null ?? "ok"; // "ok"

// ternary oeprator

const price = 100;

const isHighPrice = price > 100 ? "high" : "low";
console.log("isHighPrice", isHighPrice);
