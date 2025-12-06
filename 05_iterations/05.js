// for each loop

const birds = ["crow", "eagle", "kiwi", "hen", "bulbul"];

// birds.forEach((item, index, arr) => {
//   console.log(`the birds are ${index}: ${item} of ${arr}`);
// });

// for each has parameter as item , index and whole arry

// iterations through array of objects  using for each

const studentDb = [
  {
    name: "karthik",
    usn: 1,
  },
  {
    name: "ram",
    usn: 2,
  },
  {
    name: "sham",
    usn: 3,
  },
];

studentDb.forEach((item, index) => {
  console.log(`the student num ${index} : ${item.name} || ${item.usn}`);
});

// | Method    | Purpose                                                                                                 |
// | --------- | ------------------------------------------------------------------------------------------------------- |
// | `forEach` | Used to **execute a function for each array element**. It **does not return anything**.                 |
// | `map`     | Used to **transform each element of an array** and returns a **new array** with the transformed values. |

// 2. Return Value

// forEach → undefined

// map → new array

// 3. Chaining

// forEach → cannot be chained (returns undefined)

// map → can be chained with other array methods
