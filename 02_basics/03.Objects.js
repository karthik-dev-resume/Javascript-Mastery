// objects in javascript

// the object is a collection of key value pairs

// the object can be  decalred using object literal syntax or using the Object constructor (singleton)

const person = {
  name: "Alice",
  age: 25,
  isStudent: false,
};

// access the value in the object

// console.log(`name: ${person.name}`); // access name property
// console.log(`age: ${person["age"]}`); // access age property

// interview quwstion : how to add a new property to an object
// const studentId = Symbol("usn");

// const studentInfo = {
//   name: "Bob",
//   age: 22,
//   isEnrolled: true,
//   [studentId]: "CS001", // using symbol as key
// };

// console.log(typeof studentInfo[studentId]); // symbol

// change value of object

// person.age = 26; // change age property
// console.log(`Updated age: ${person.age}`);

// object freeze - prevents modification of existing properties and addition of new properties
// Object.freeze(studentInfo);
// person.age = 20;

// console.log(studentInfo); // age will remain 26

// functions inside an object

const calculator = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
  name: "Simple Calculator",
};

console.log("Addition:", calculator.add(10, 5)); // 15
console.log("Subtraction:", calculator.subtract(10, 5)); // 5

//

const studentInfo = {
  usm: "092",
  name: "karthik",
  age: 24,
};

studentInfo.gender = "male";
studentInfo.greet = function () {
  console.log("hello!! good morning");
};
studentInfo.greetWithName = function () {
  console.log("hello!! good morning" + " " + this.name);
};

console.log(studentInfo.greetWithName());
