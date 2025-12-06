// for (let index = 0; index < 10; index++) {
//   const element = index;
//   console.log(element);
// }

let number = 0;

// for (number = 0; number < 10; number++) {
//   const updatedNum = number;
//   if (updatedNum === 6) {
//     console.log(`the number is bvest is 6`);
//   }

//   console.log("upodated num", updatedNum);
// }

// task to print the table

for (let i = 0; i <= 2; i++) {
  console.log(`the outer loop is`, i);

  for (let j = 0; j <= 10; j++) {
    console.log(`${i} * ${j} = ${i * j}`);
  }
}

const fruits = ["banana", "pineapple", "orange"];

for (let index = 0; index < fruits.length; index++) {
  const element = fruits[index];
  console.log(element);
}

// key words in loop
//break and continue

//  print the number from one to five

for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    console.log(`the value is 5`);
    continue;
  }
  console.log(`the outer loop`, i);
}

for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    console.log(`the value is 5`);
    break;
  }
  console.log(`the outer loop`, i);
}
