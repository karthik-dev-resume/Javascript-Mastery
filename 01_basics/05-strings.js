// strings interpolation
const name = "JavaScript basics"; // type 1 of declaring string
// console.log(`Hello, welcome to ${name}!`); // Using backticks for string interpolation

const userName = new String("karthik"); // type 2 of declaring string

// console.log(name.length); // length property to get the length of the string
// console.log(name.toUpperCase()); // toUpperCase() method to convert string to uppercase
// console.log(name.toLowerCase()); // toLowerCase() method to convert string to lowercase
// console.log(name.indexOf("basics")); // indexOf() method to find the index of a substring
// console.log(name.slice(0, 10)); // slice() method to extract a part of the string , also it gives -ve indexing
// console.log(name.substring(0, 10)); // substring() method to extract a part of the string
// console.log(name.replace("basics", "tutorials")); // replace() method to replace a substring
// console.log(name.split(" ")); // split() method to split the string into an array of substrings
// console.log(name.includes("JavaScript")); // includes() method to check if a substring exists
// console.log(name.startsWith("J")); // startsWith() method to check if the string starts with a substring
console.log(name.endsWith("s")); // endsWith() method to check if the string ends with a substring
console.log(name.repeat(2)); // repeat() method to repeat the string multiple times
// console.log(name.trim()); // trim() method to remove whitespace from both ends of the string

// if you want to convert string to array , then use split

let greeting = "Hello, welcome to JavaScript basics!";

const wordsArray = greeting.split(" "); // Splits the string into an array of words
console.log("wordsArray", wordsArray);
const individualWords = greeting.split(""); // Accessing the first word

const triminbetwenSpaces = greeting.replace(/\s/g, ""); // removes all spaces in between the string|
console.log("triminbetwenSpaces", triminbetwenSpaces);
const spacesTrimAndSplit = triminbetwenSpaces.split(""); // splits the string by spaces

console.log(spacesTrimAndSplit); // Output: [ 'Hello,', 'welcome', 'to', 'JavaScript', 'basics!' ]
