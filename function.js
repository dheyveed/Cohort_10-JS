/*
// functions without params or static function
function add(){
    let a = 10;
    let b = 20;
    let c = a + b;
    console.log(c)
}
add()

// functions with params

function add2(a, b){
    let c = a + b;
    console.log(c)
}
add2(8, 4)
*/

/**
 * Do the following
 * Subtraction of two numbers (params)
 * division of numbers (params)
 * multiplication of two numbers (Params)
 * modulo of two numbers (Params)
 */

/*

function subtract(Num1, Num2){
    let Num3 = Num1 - Num2;
    console.log(Num3)
}
subtract(8, 4)
function division(div1, div2){
    let div3 = div1 / div2;
    console.log(div3)
}
division(8, 4)
function multiply(mul1, mul2){
    let mul3 = mul1 * mul2;
    console.log(mul3)
}
multiply(8, 4)
function modulo(mod1, mod2){
    let mod3 = mod1%mod2;
    console.log(mod3)
}
modulo(8, 3)

function greet(name){
    return `WELCOME TO OUR SITE DEAR ${name}`
}

const greetExpression = function(name){
    return "Hi " + name;
};

console.log(greet("Esther"))
console.log(greet("Uzoma"))
console.log(greet("Titi"))
console.log(greetExpression("Esther"))
console.log(greetExpression("Uzoma"))
console.log(greetExpression("Titi"))

function ageChecker(age){
    if(age >= 18){
        return "You are eligible to vote"
    }else{
        return "You are not eligible to vote"
    }
}

console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(18)) 
console.log(ageChecker(24))

*/

/** A function expression is a function that is assigned to a variable. 
 * It can be anonymous or named.
 * It stores a function inside a variable. It works exactly the same as a declaration, just written differently.
 * It works exactly like a function declaration, but the function is not hoisted to the top of the scope. 
 * It can be used as a callback function or passed as an argument to another function. 
 * Example of a function expression:
 * const greet = function(name) {
 *   return "Hello, " + name + "!";
 * };
 * console.log(greet(&quot;Esther&quot)) // Output: "Hello, Esther!"
 * Example of a declaration:
 * function greet(name) {
 *   return "Hello, " + name + "!";
 * }
*/

//ARROW FUNCTIONS
 /* Arrow functions are a more concise way to write functions in JavaScript. 
 * They are anonymous functions that can be assigned to a variable or passed as an argument to another function.
 * They have a shorter syntax than regular functions and do not have their own 'this' value.
 */

// Regular function:
function multiply(a, b) {return a * b;}

// Expression function:
const multiply2 = function(a, b) {return a * b; };

// Arrow function:
const multiply3 = (a, b) => { return a * b;};

// Arrow functions with one line
const oneLine = (name) => `Hello, ${name}!`;

// Arrow functions with one parameter
const double = num => num * 2;

console.log(multiply3(4, 5)); // Output: 20
console.log(oneLine("Samuel")); // Output: "Hello, Samuel!"
console.log(double(4)); // Output: 8


const grader = (score) => {
    if(score >= 70){
        return "Grade A"
    }else if(score >= 50){
        return "Grade B"
    }else if(score >= 30){
        return "Grade C"
    }else {
        return "Grade F"
    }
}
console.log(grader(75)) // Output: "Grade A"
console.log(grader(2)) // Output: "Grade F"
console.log(grader(44)) // Output: "Grade C"
console.log(grader(23)) // Output: "Grade F"

// SCOPES
/* A scope is the current context of code, which determines the accessibility of variables to JavaScript.
It determines the visibility and lifetime of variables and functions in different parts of the code.
There are two types of scopes in JavaScript: global scope and local scope.  
*/
//GLOBAL SCOPE
/* A variable declared outside of a function is in the global scope.
It can be accessed from anywhere in the code, including inside functions.
A variable declared with var, let, or const outside of a function is in the global scope.
A variable declared with var, let, or const inside a function is in the local scope.
*/
let schoolfees;
const payFees = () => {
    schoolfees = 5000;
    return schoolfees;
}
console.log(payFees()) // Output: 5000
console.log("this is the school fees:" + schoolfees) // Output: 5000

//LOCAL SCOPE
/* A variable declared inside a function is in the local scope.
It can only be accessed from within that function.
* A variable declared with var, let, or const inside a function is in the local scope.
* A variable declared with var, let, or const outside of a function is in the global scope.
*/
const payFees2 = () => {
    let schoolfees2 = 5000;
    return schoolfees2;
}
console.log(payFees2()) // Output: 5000
