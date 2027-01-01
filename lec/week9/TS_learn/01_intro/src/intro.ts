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
const isLegal = (age: number): boolean => {
    return age >= 18 ? true : false
}

console.log(isLegal(19))


// function that take function as argument and run afte 2 sec
// aa: () => void) new way of giving type in ts
//  it means aa is function that expect no parameter and its return type is void 
// ❌ we cant write aa : void or aa : number
function runAfter2Sc(aa: () => void) {
    setTimeout(aa, 2000);
}
function aa() : void{
    console.log(`Ran after 2 sec`)
}
runAfter2Sc(aa)

// rootDir -> where our TS code will be there
// outDir -> where JS file will build form TS
// for better project structure

// "noImplicitAny": true -> TS has another type i.e "any"
// TS do have type inference that automatically choose the type 
// it Prevents TS to implicitly inferred any
// however if we give explicitly then it will get successfully build