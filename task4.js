const readline = require("readline-sync");

let username = readline.question("Enter username: ");

if (username === "admin") {

    let password = readline.question("Enter password: ");

    if (password === "1234") {

        console.log("Login Success");

    } else {

        console.log("Wrong Password");
    }

} else {

    console.log("Invalid Username");
}