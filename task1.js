const readline = require("readline-sync");

let studentName = readline.question("Enter student name: ");
let department = readline.question("Enter department: ");
let age = readline.question("Enter age: ");

console.log(`Welcome ${studentName}`);
console.log(`Department: ${department}`);
console.log(`Age: ${age}`);