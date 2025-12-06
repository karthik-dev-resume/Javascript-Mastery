// control flow

// the control flow in js is nothing but having a idea of what code needs to be executed

// if-else

// var name = "karthik";

// if (name === "karthik") {
//   var karthik = "don";
//   console.log(`the name is , ${name}`);
// } if

// console.log("ddd", karthik);

// short hand notation

const userLoggedIn = true;
const hasValidAge = true;

if (userLoggedIn && hasValidAge) {
  console.log("user can buy things");
} else if (userLoggedIn) {
  console.log(`user is logged in`);
} else if (hasValidAge) {
  console.log(`user has valid age`);
} else {
  console.log("none of the values are true");
}
