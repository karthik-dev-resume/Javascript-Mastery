// scopes in javascript

// a scope defines where variables and functions are accessible in your code.

// Types of Scope in JavaScript:

// Global Scope – Variables declared outside any function or block.
// → Accessible everywhere in the code.

// Function Scope – Variables declared with var inside a function.
// → Accessible only inside that function.

// Block Scope – Variables declared with let or const inside {}.
// → Accessible only within that block.

// Lexical Scope – Inner functions can access variables from their outer (parent) functions.
const a = 10;
let b = 20;
var c = 30;

const changeNumber = () => {
  const a = 10;
  let b = 20;
  var c = 40;
  return c;
};
const data = changeNumber();
console.log(data);

// example for var let and const
function printNumbers() {
  const a = 10;
  let b = 20;
  var c = 30;

  if (true) {
    const addedData = a + b;
    console.log(addedData);
    var diplsayData = "hello";
    const hello = "hello world";
  }
  console.log(diplsayData);
  console.log(hello);
  // console.log(addedData);
  // ReferenceError: addedData is not defined
}
printNumbers();
