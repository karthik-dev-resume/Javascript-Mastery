// obejct mapping / loopping

// the object maping is done with for in loop

const languages = {
  js: "javascript",
  cpp: "c plus",
  rb: "ruby",
};

for (const keys in languages) {
  console.log("keys", keys); // to print keys of object
  console.log("keys", languages[keys]); // to print values of object
}

// using array to print for In loop

const programs = ["c++", "ruby", "java"];

for (const num in programs) {
  console.log("wwwwww", programs[num]);
  console.log("wwwwww", num);
}
