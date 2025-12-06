// maps

const myNumbers = [1, 2, 3, 4, 5, 6, 8];

const addedNumber = myNumbers.map((item) => {
  return item * 10;
});
// console.log("addedNumber", addedNumber);

// chaining method

// filter 4 and 5 and then map rest  with 10

const filteredCalc = myNumbers
  .filter((item) => item > 5 || item < 4)
  .map((item) => item * 10);

console.log("final answer", filteredCalc);
