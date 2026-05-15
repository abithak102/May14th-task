const readline = require("readline-sync");

let balance = 10000;

let amount = Number(
    readline.question("Enter withdrawal amount: ")
);

if (amount >= 100 && amount <= balance) {

    console.log("Transaction Successful");

} else if (amount < 100) {

    console.log("Minimum withdrawal is 100");

} else {

    console.log("Insufficient Balance");
}