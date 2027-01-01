"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const x = 5;
let n;
// n = "Hari"
// console.log(x)
// function with greet
function greet(name, age, city) {
    console.log(`hello ${name} jii`);
}
greet("Shawarma", 36, "24th avenue gaur city");
// type inference -> when inputs are in number then TS automatically know return type will be number
// though it is good practice to explicitly give type  
// summation
function sum(num1, num2) {
    return num1 + num2;
}
console.log(`sum ${sum(5, 6)}`);
// function that take function as argument and run afte 2 sec
function runAfter2Sc(aa) {
    setTimeout(() => {
        aa();
    }, 2000);
}
// return true or false based on user is 18
const isLegal = (age) => {
    return age >= 18 ? true : false;
};
console.log(isLegal(19));
runAfter2Sc(isLegal(12));
