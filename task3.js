const readline = require("readline-sync");

let orderAmount = Number(
    readline.question("Enter order amount: ")
);

let result =
    orderAmount > 499
    ? "Free Delivery Available"
    : "Delivery Charges Applied";

console.log(result);