// arrays in javascript

//  COLLECTION OF MULTIPLE VALUES UNDER A SINGLE VARIABLE NAME

// FEATURES OF ARRAYS IN JS

// 1. DYNAMIC SIZED : ARRAYS IN JS CAN GROW AND SHRINK IN SIZE AS NEEDED
// 2. MIXED DATA TYPES : ARRAYS IN JS CAN HOLD ELEMENTS OF DIFFERENT DATA TYPES TOGETHER
// 3. INDEXED COLLECTION : ELEMENTS IN AN ARRAY ARE ACCESSED USING NUMERICAL INDICES STARTING FROM 0

const myArray = [10, "hello", true, null, undefined, 25.5];

const newArray = new Array(1, 2, 3, 4, 5); // using Array constructor

//Array methods

// 1. push() - adds one or more elements to the end of an array

// myArray.push("newElement");
// console.log("After push:", myArray);

// 2. pop() - removes the last element from an array and returns it

// const poppedElement = myArray.pop();
// console.log("Popped Element:", poppedElement);
// console.log("After pop:", myArray);

// 3. shift() - removes the first element from an array and returns it
// const shiftedElement = myArray.shift();
// console.log("Shifted Element:", shiftedElement);
// console.log("After shift:", myArray);

// 4. unshift() - adds one or more elements to the beginning of an array
// myArray.unshift("firstElement");
// console.log("After unshift:", myArray);

// 5. indexOf() - returns the first index at which a given element can be found in the array, or -1 if it is not present

// const index = arrayName.indexOf("Charlie");
// console.log("Index of 'Charlie':", index); // 2

//6. join() - joins all elements of an array into a string
// const joinedString = arrayName.join(" ");
// console.log("Joined String:", joinedString); // "AliceBobCharlieDavid"

// const arrayName = ["Alice", "Bob", "Charlie", "David"];

// 7. slice() - returns a shallow copy of a portion of an array into a new array object
// const slicedArray = arrayName.slice(1, 3); // from index 1 to index 3 (not included)
// console.log("Sliced Array:", slicedArray); // ["Bob", "Charlie"]

// in slice the original array is not affected , there will be a copy of the original array from the specified indices

// 8. splice() - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place
// const splicedArray = arrayName.splice(1, 2, "Eve", "Frank"); // from index 1 remove 2 elements and add Eve and Frank
// console.log("Spliced Array:", splicedArray); // ["Bob", "Charlie"]
// console.log("After Splice:", arrayName); // ["Alice", "Eve", "Frank", "David"]
