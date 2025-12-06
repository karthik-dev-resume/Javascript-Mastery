// Javascript execution context

// Note: JavaScript is single-threaded, meaning it has one main thread of execution — it can run only one piece of code at a time (one call stack).

// eg: function taskOne() {
//   console.log("Task One");
// }

// function taskTwo() {
//   console.log("Task Two");
// }

// function taskThree() {
//   console.log("Task Three");
// }

// taskOne();
// taskTwo();
// taskThree();

// Explanation:

// JavaScript executes one line at a time, top to bottom.
// taskOne() runs → prints “Task One” → finishes before the next starts.
// Then taskTwo() runs, then taskThree().
// There’s only one call stack, so no two functions run simultaneous

// JEC is nothing but how  javascript will run you file and execute the file

// To run the file , java script will run in 2 phase

// 1. Global execution context - when the javascritp file is run , it creates GEC and store it in this keyword

// The GEC is different in browser , node etc . In browswer it is window object , in node is is empty object

// type of etc
// GLOBAL EXECUTION CONTEXT
// FUNCTION EXECUTION CONTEXT

// 2 PHASES WHERE JS CODE IS EXECUTED

// 1. Memory creation phase
// 2. Execution phase

steps;

// 1. global execution phase : any piece of code will go through this phase first  and  will be located under this keyword
// 2. memory creation phase
// 3. execution phase

// eg

let num1 = 10;
let num2 = 20;

function addNum(val1, val2) {
  let total = val1 + val2;
  return total;
}

let result1 = addNum(num1, num2);
let result2 = addNum(3, 4);

// entire peice of code is located under this
// memory is allowcated

// -> num1 - undefined
// -> num2 - undefined
// addNum () -> defination
// result1 - undefined
// result2 - undefined

// execution phase
//  num1 -> 10
// num2 -> 20
// function defination will be skiped , and it will go to the function execution
// addNum => creates another execution context  with has new enivorment variable + execution thread
// result1 => 30
// addNum => creates another execution context  with has new enivorment variable + execution thread

// for first
//  memory allaocation
// num1 -> undefined
// num2 -> undefined
// total -> undefined

// Execution Phase
// val1 -> 10
// val2 -> 20
// total -> 30   // this value will be returned to the parent (global) execution context
// Delete this function's execution context
// Return control back to the parent (global) execution context

// for second
//  memory allaocation
// num1 -> undefined
// num1 -> undefined
// total -> undefined

// execution phase
// val1 -> 3
// val2 -> 4
// total -> 7
// Return 7 to the global execution context
// Delete the function execution context

// Call stack - > The call stack in JavaScript is a data structure that keeps track of the order in which functions are called and executed.

// in call stack LIFO works
