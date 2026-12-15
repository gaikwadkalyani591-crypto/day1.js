
let balance = 5000;

let choice = 2;
let amount = 1000;

console.log("Welcome to Kalyani ATM");

if (choice === 1) {
    console.log("Your Balance:", balance);
}
else if (choice === 2) {
    balance = balance + amount;
    console.log("Deposited:", amount);
    console.log("New Balance:", balance);
}
else if (choice === 3) {
    if (amount <= balance) {
        balance = balance - amount;
        console.log("Withdrawn:", amount);
        console.log("Remaining Balance:", balance);
    } 
    else {
        console.log("Insufficient Balance!");
    }
}
else {
    console.log("Invalid Choice!");
}

console.log("Thank You!");
