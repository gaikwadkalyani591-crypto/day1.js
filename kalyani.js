
let name = "Kalyani";

let english = 85;
let maths = 90;
let science = 95;
let computer = 65;
let marathi = 88;

let total = english + maths + science + computer + marathi;

let percentage = total / 5;

console.log("Student Name:", name);
console.log("Total Marks:", total);
console.log("Percentage:", percentage + "%");

if (percentage >= 90) {
    console.log("Grade: A+");
} else if (percentage >= 75) {
    console.log("Grade: A");
} else if (percentage >= 60) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}
