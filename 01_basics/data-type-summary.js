// primitive data types

// string , number , boolean , bigint  undefined , null , symbol

// reference || non prim itive data data types

// object , array , function

// note ": JavaScript is a dynamically typed language. This means that variable types are determined at runtime, and you do not need to explicitly declare the type of a variable before using it."

// typeOf 'null' is object , "undefined" is undefined

// the type of non-primitive data types is object like array , object , function , for function it is object fnctipon

// Return type of variables in JavaScript
// 1) Primitive Datatypes
//        Number => number
//        String  => string
//        Boolean  => boolean
//        null  => object
//        undefined  =>  undefined
//        Symbol  =>  symbol
//        BigInt  =>  bigint

// 2) Non-primitive Datatypes
//        Arrays  =>  object
//        Function  =>  function
//        Object  =>  object

//**************************** memory ********************************* */

// Memory in JavaScript : stack and heap

// Stack Memory : it stores primitive data types (number , string , boolean , bigint , undefined , null , symbol) and function references , you will get a copy of it
// Heap Memory : it stores non-primitive data types (object , array , function) //original value is changed

// stack memory ex
let name = "karthik";

let anotheName = name; // copy of the value is stored in anotheName
anotheName = "shetty";

console.log(anotheName, name); // karthik raja

// heap memory ex

let userOne = {
  name: "karthik",
  age: 24,
  gender: "male",
};

let userTwo = userOne; // reference of userOne is stored in userTwo

userTwo.age = 25;

console.log(userOne.age, userTwo.age); // 25 25
