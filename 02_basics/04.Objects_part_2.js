// Objects in javascript

// defining an object

const student = {}; /*this is through object literal syntax*/
const studedent1 = new Object(); /*this is through object constructor syntax*/

// merging of 2 objects

const address = {
  city: "Bangalore",
  state: "Karnataka",
  country: "India",
};
const studentDetails = Object.assign({}, student, address); // merges student and address objects into a new object
const studentDetails2 = { ...student, ...address }; // using spread operator to merge objects

// Object builtin methods

// console.log("Keys:", Object.keys(address)); // returns an array of keys
// console.log("Values:", Object.values(address)); // returns an array of values
// console.log("Entries:", Object.entries(address)); // returns an array of key-value pairs
// console.log("Has city key:", address.hasOwnProperty("city")); // checks if 'city' key exists in address object

// Object destructuring

const { city: changedName, state, country } = address; // destructuring assignment

console.log("changedName", changedName); // Bangalore
