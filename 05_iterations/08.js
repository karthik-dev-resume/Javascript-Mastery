//reduce

// const arrayNumber = [1, 2, 3, 4, 5, 6, 7, 8];

// const totalArrayValue = arrayNumber.reduce((acc, currval) => {
//   return acc + currval;
// }, 0);
// console.log("totalArrayValue", totalArrayValue);
// here , the initial value of acc will be 0 , whoch is defined . reduce is usally used to find the sum of total array

const shoppingCart = [
  {
    productName: "lux",
    quantity: 2,
    price: 10,
  },
  {
    productName: "oil",
    quantity: 1,
    price: 20,
  },
  {
    productName: "chocolate",
    quantity: 3,
    price: 5,
  },
];

const shoppingCartValues = shoppingCart.reduce((acc, curr) => {
  const finalValue = curr.price * curr.quantity;

  return acc + finalValue;
}, 0);

console.log("shoppingCartValues", shoppingCartValues);
