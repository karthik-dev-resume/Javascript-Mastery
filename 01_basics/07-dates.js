// dates in javascript

const currentDate = new Date(); // creates a new date object with the current date and time
console.log(`the time is ${currentDate.toLocaleTimeString()}`); // prints the current time in a human-readable format

const specificDate = new Date("2023-12-25T10:30:00"); // creates a new date object for December 25, 2023 at 10:30 AM
console.log(`the specific date is ${specificDate.toLocaleString()}`); // prints the specific date and time in a human-readable format

const timeStamp = currentDate.toLocaleTimeString();
console.log(`the timestamp is ${timeStamp}`); // prints the time portion of the current date as a string

// convert current minisecond time

const currentTimeInMs = Date.now(); // current time in milliseconds since Jan 1, 1970

// Convert milliseconds to total seconds
const totalSeconds = Math.floor(currentTimeInMs / 1000);

// Calculate hours, minutes, and seconds
const hours = Math.floor(totalSeconds / 3600); // 1 hour = 3600 seconds
const minutes = Math.floor((totalSeconds % 3600) / 60); // remaining minutes
const seconds = totalSeconds % 60; // remaining seconds

console.log(`Hours: ${hours}, Minutes: ${minutes}, Seconds: ${seconds}`);

// mili seconds to hours minutes seconds

const msToTime = "5000000";

const totalsec = Math.floor(msToTime / 1000);
const hrs = Math.floor(totalsec / 3600);
const mins = Math.floor((totalsec % 3600) / 60);
const secs = totalsec % 60;

console.log(`Hours: ${hrs}, Minutes: ${mins}, Seconds: ${secs}`);
