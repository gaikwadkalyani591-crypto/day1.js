let fruits = ["Apple", "Mango"];

fruits.push("Banana");

console.log(fruits);

fruits.unshift("Orange");

console.log(fruits);

fruits.pop();

console.log(fruits);
let names = ["Amit", "Rahul", "Kalyani"];

names.forEach(function(name) {
    console.log(name);
});
let numbers = [2, 4, 6, 8];

let result = numbers.map(num => num * 2);

console.log(result);