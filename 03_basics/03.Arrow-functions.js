const studentDb = {
  name: "karthik",
  usn: 12,
  welcomeGreet: function () {
    console.log(this.name);
  },
};

// studentDb.welcomeGreet();
// studentDb.name = "shetty";
// studentDb.welcomeGreet();

// Arrow function

// Shorter syntax than traditional functions.

// Implicit return — if the function has only one expression, you can omit return and curly braces.

// Lexical this binding — arrow functions do not have their own this; they use the this value from their surrounding scope.

// Cannot be used as constructors (can’t use new with them).

//this is a special keyword in JavaScript that refers to the object that is currently executing the code.

const person = {
  name: "Ali",

  // Regular function
  //   sayNameRegular: function () {
  //     console.log("Regular:", this.name);
  //     console.log(this);
  //   },

  // Arrow function
  sayNameArrow: () => {
    this.name = "don";
    console.log("Arrow:", this.name);
    console.log(this);
  },
};

// person.sayNameRegular(); // ✅ "Regular: Ali"
person.sayNameArrow(); // ❌ "Arrow: undefined"
