const x: number = 5;

let n: number;
// n = "Hari"
// console.log(x)

// function with greet
function greet(name: string, age: number, city: string): void {
  console.log(`hello ${name} jii`);
}

greet("Shawarma", 36, "24th avenue gaur city");

// type inference -> when inputs are in number then TS automatically know return type will be number
// though it is good practice to explicitly give type  
// summation
function sum(num1: number, num2: number): number {
    return num1 + num2
}

console.log(`sum ${sum(5, 6)}`)


// return true or false based on user is 18
const ageVr = (age: number): boolean => {
    return age >= 18 ? true : false
}

console.log(ageVr(19))