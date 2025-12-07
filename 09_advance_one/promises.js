// Promises : the promises in the javascript is an object that represent an eventual completion /failure of asyc operation in javascript

// types of way to define promises

1;

// const promiseOne = new Promise((resolve, reject) => {
//   // you will be handling asyc operations
//   setTimeout(() => {
//     console.log("printed this console after 1 sec");
//     resolve();
//   }, 1000);
// });

// promiseOne.then(() => {
//   console.log("promise consumed");
// });

2;

// new Promise((resolve, reject) => {
//   // you will be handling asyc operations
//   setTimeout(() => {
//     console.log("printed this console after 1 sec");
//     resolve();
//   }, 1000);
// }).then(() => {
//   console.log("the promise is consumed in the second method");
// });

3;

// const promiseThree = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve({ userName: "karthik", email: "shettykarthik.gmail.com" });
//   }, 1000);
// });

// promiseThree.then((ags) => {
//   console.log("ags", ags);
// });

4;

// const promiseFour = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let error = false;
//     if (!error) {
//       resolve({ userName: "karthik", email: "shettykarthik.gmail.com" });
//     } else {
//       reject({ userName: " na ", email: "na" });
//     }
//   }, 1000);
// });
// promiseFour
//   .then((args) => {
//     return args.userName;
//   })
//   .then((userName) => {
//     console.log(userName);
//   })
//   .catch((error) => {
//     console.log("error", error);
//   })
//   .finally(() => console.log("the promise is executed"));

5;

// const promiseFive = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let error = true;
//     if (!error) {
//       resolve({ lang: "javascript", password: "java123" });
//     } else {
//       reject("error occured");
//     }
//   }, 1000);
// });

// const getfunc = async () => {
//   try {
//     const data = await promiseFive;
//     console.log("data", data);
//   } catch (error) {
//     console.log("promiseFive error", error);
//   }
// };

// console.log(getfunc());

6;
// using catch block
// const getUsers = async () => {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const userData = await res.json();
//     console.log("userData", userData);
//   } catch (error) {
//     console.log("error", error);
//   }
// };

// getUsers();

fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => {
    return res.json();
  })
  .then((userData) => {
    console.log("userData", userData);
  })
  .catch((error) => {
    comsole.log("error", error);
  });
