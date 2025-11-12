import readline from "readline-sync"
import chalk from 'chalk';
console.clear();

// let userName = readline.question(chalk.blue("Enter your username :"));
// let password = readline.question(chalk.yellow("Enter your password :"));

console.log(chalk.red("==============================="));
console.log(chalk.red("   INSTAGRAM LOGIN PAGE        "));
console.log(chalk.red("==============================="));

console.log("\n");

let userName = readline.question(chalk.blue("Enter your username :"));
let password = readline.question(chalk.yellow("Enter your password :"),
{hideEchoBack: true})

console.log(chalk.gray("\nChecking credentailes"));



// Simple chalk 

if (userName === "Bob" && password === "123456"){
    console.log("✅ Login Successful");
    console.log(` Welcome back ${userName}`);
} else{
    console.log("❌ Logine Failed!");
    console.log(" ❌Invalid userName or password");
}

console.log("\n Thank you for using Instagram CFI");


console.log(object);
console.log();