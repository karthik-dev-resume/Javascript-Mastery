// filter

//  the differnece between for each and filter / map is it return the values , for each does not

const numbers = [1, 2, 3, 4, 5, 6, 8, 6, 7];

const filteredNumbers = numbers.filter((num) => num > 5); // explicity fuction call
const filteredNumbersWithArrow = numbers.filter((num) => {
  const value = num > 5;
  return value;
});
console.log(filteredNumbers);

// filter using for each

// numbers.forEach((num) => {
//   if (num > 5) console.log(num);
// });

// filter using array of objects

const studentDb = [
  {
    name: "karthik",
    usn: 1,
    gender: "male",
  },
  {
    name: "ram",
    usn: 2,
    gender: "male",
  },
  {
    name: "sham",
    usn: 3,
    gender: "male",
  },
  {
    name: "esha",
    usn: 4,
    gender: "female",
  },
];

const filteredMaleStudents = studentDb.filter((student, index) => {
  return student.gender === "female";
});
console.log("filteredMaleStudents", filteredMaleStudents);
