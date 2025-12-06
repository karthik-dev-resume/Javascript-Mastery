// functions in javascript

// functions are used to perform a specific task

// functions can be declared using function declaration, function expression, arrow function

// function declaration

// function greet() {
//   console.log("Hello, welcome to JavaScript basics!");
// }

// greet();

// // function expression

// const greet = function () {
//   console.log("Hello, welcome to JavaScript basics!");
// };

// greet();

// // arrow function

// const greet = () => {
//   console.log("Hello, welcome to JavaScript basics!");
// };

// greet();

// // function with parameters

// function greet(name) {
//   console.log("Hello, welcome to JavaScript basics!", name);
// }

// greet("John");

// function with return statement

function add(a, b) {
  return a + b;
}

console.log(add(10, 20));

// function with default parameters

function add(a, b = 10) {
  return a + b;
}

console.log(add(10));

// function with rest parametersZ

function add(...args) {
  return args.reduce((acc, curr) => acc + curr, 0);
}

console.log(add(10, 20, 30, 40, 50));

// function with object

const user = {
  name: "karthik",
  role: "intern",
};

const getUserData = (userObj) => {
  return `the user data is ${userObj.name} & ${userObj.role}`;
};

console.log(getUserData(user)); // the user data is karthik & intern
console.log(getUserData(getUserData)); //the user data is getUserData & undefined

//function with array

const array1 = [100, 20, 30, 40];

function getNumberInex(array1) {
  return array1[3];
}

console.log(getNumberInex(array1));

// note: in function decalartion you can invoke the function any whit functionre in the code , but not function exprress

// | Term          | Example         | Description                           |
// | ------------- | --------------- | ------------------------------------- |
// | Function Call | `add(2, 3)`     | Executes a standalone function        |
// | Method        | `obj.add(2, 3)` | Function inside an object             |
// | Constructor   | `new Car()`     | Creates an object instance with `new` |
