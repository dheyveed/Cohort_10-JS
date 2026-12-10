/* Printing or display on JavaScript

console.log("HELLO, WORLD!");
*/

// variable declaration

var me =  "Friday"; // allows you to use the same variable name twice in the same scope
var me = "Esther"; // same variable redeclared
me = "Vine"; // same variable reassigned

let myName = "Esther"; // would not allow you to redeclare the same variable name in the same scope but allows you to reassign the value
// let myName = "Vine"; // This would cause a SyntaxError
myName = "Vine"; // This is allowed

const age = 25; // allows you to neither reassign nor redefine the value. Used for a constant variable, the value must be assigned at the time of declaration or value that doesn't change


console.log(me);
console.log(myName);
console.log(age);

/* Data types in JavaScript
Types: Primitive and Non-Primitive


1. String
var name = "Esther"; // can be declared using single or double quotes
var name2 = 'Esther'; // can be declared using single or double quotes      

2. Number
var age = 25; // integer
var height = 5.8; // floating-point number

3. Boolean
var isStudent = true; // true or false

4. Undefined
var undefinedVariable; // declared or created but not assigned a value

5. Null
var nullVariable = null; // explicitly assigned a null value

6. Array
var fruits = ["apple", "banana", "cherry"]; // an ordered list of values

Code Examples */

let testStr= "Hello, Class!"; // String
let testNum = 5; // Number
let testBool = true; // Boolean
let testNull = null; // Null
let testUndefined;


console.log(testStr); // Output: Hello, Class!
console.log(testNum); // Output: 5
console.log(testBool); // Output: true  
console.log(testNull); 
console.log(testUndefined);

let login = "Esther, esther@test.com"
login = null

let exam;
exam = 60
console.log(exam)

/*Operators
Operators are symbols that perform actions on values. There are several types
*/

let x = 25
let y = 4

// Arithmetic Operators (For Mathematical operations)
console.log (x + y)
console.log(x - y)
console.log(x * y)
console.log(x / y)
console.log(x % y)

// Comparison Operator (for asking true or false response)
/*
    == : equality operator
    === : strictly equality operator
    !== : inequality operator
    !=== : strictly inequality operator
    > : greater than operator
    < : less than operator
    >= : greater than or operator
    <= : less than or equal operator
*/

console.log (x == y) // Equal to
console.log (x === y) // Stricty equal to
console.log (x != y) // Not Equal to
console.log (x !== y) // Not Strictly equal to
console.log (x > y) // Greater than
console.log (x < y) // Less than
console.log (x >= y) // Greater than or equal to
console.log (x <= y) // Less than or equal to

// Logical Operator (combining conditions)

/* return type is boolean
&& (AND) both condtions must be met
|| (OR) at least one condition must be met
! (NOT) negates or doing the opposite
*/

let hasId = true
let userAge = 30

console.log(hasId && userAge >= 18) //true && true = true
console.log(hasId || userAge >= 18) //true || true = true
console.log(!hasId) //false

let votersCard = true
let citizen = false

console.log(votersCard && citizen) //true && false = false
console.log(votersCard || citizen) //true || false = true
console.log(!votersCard) //false
console.log(!citizen) //false

//Assigmnent Operators: for storing and updating values

/*
= : assignment operator
+= : addition assignment operator
-= : subtraction assignment operator
*= : multiplication assignment operator
/= : division assignment operator
%= : modulus assignment operator
++ : increment operator
-- : decrement operator
*/

let a = 10
let b = 5

a += b // a = a + b
console.log(a)
a -= b // a = a - b
console.log(a)
a *= b // a = a * b
console.log(a)
a /= b // a = a / b
console.log(a)
a %= b // a = a % b
console.log(a)
a++ // a = a + 1
console.log(a)
a-- // a = a - 1
console.log(a) // 15

console.log()