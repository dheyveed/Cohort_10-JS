let students = ["Ada", "Bayo", "Chisom", "David", "Emeka"];

console.log(students[0]);
console.log(students[2]);
console.log(students[4]);

// Length: How many items are in the array
console.log(students.length); // 5

// Last item in using length
console.log(students[students.length - 1]); // Emeka
console.log(students[4]); // Emeka


// Array methods
// Methods are inbuilt functions that are used to manipulate arrays (datatypes).
//push() - adds an item to the end of the array
students.push("Femi");
console.log(students); // ["Ada", "Bayo", "Chisom", "David", "Emeka", "Femi"]

//pop() - removes the last item from the array
students.pop();
console.log(students); // ["Ada", "Bayo", "Chisom", "David", "Emeka"]

//shift() - removes the first item from the array
students.shift();
console.log(students); // ["Bayo", "Chisom", "David", "Emeka"]

//unshift() - adds an item to the beginning of the array
students.unshift("Ola");
console.log(students); // ["Ola", "Bayo", "Chisom", "David", "Emeka"]

// Array Methods
// ForEach() - executes a provided function once for each array element

let fruits = ["Mango", "Orange", "Banana", "Pawpaw"];

// Print each fruit in the array using forEach
fruits.forEach(function(fruit) {
    console.log("I love " + fruit);
});
fruits.forEach(fruit => {
    console.log("I like " + fruit); // Arrow function
});

let arrOfNum = [1, 2, 3, 4, 5, 6];
arrOfNum.forEach(function(num) {
    console.log(num * 2);
});

// Map method - creates a new array populated with the results of calling a provided function on every element in the calling array
let doubledNums = arrOfNum.map((num) =>{
    return num * 2;
});
console.log(doubledNums); // [2, 4, 6, 8, 10, 12]

let prices = [100, 200, 300, 400, 500];
let pricesWithVat = prices.map((price) => {
    return price * 1.1; // 10% VAT
});

console.log(prices); // [100, 200, 300, 400, 500]
console.log(pricesWithVat); // [110, 220, 330, 440, 550]

// Filter method - creates a new array with all elements that pass the test implemented by the provided function
const studentScores = [22, 45, 78, 90, 34, 67, 88, 92, 35, 70];
// filter out scores that are greater than or equal to 70
const passingScores = studentScores.filter((score) => {
    return score >= 70;
});
console.log(passingScores); // [78, 90, 88, 92, 70]

const failingScores = studentScores.filter((score) => {
    return score < 70;
});
console.log(failingScores); // [22, 45, 34, 67, 35]

// Find method - returns the value of the first element in the array that satisfies the provided testing function

//find first student with a score above 70
let topStudent = studentScores.find(s => s >= 70);
console.log(topStudent); // 78

// FindIndex method - returns the index of the first element in the array that satisfies the provided testing function
let topStudentIndex = studentScores.findIndex(s => s >= 70);
console.log(topStudentIndex); // 2


let myArray = [10, 15, 20, 25, 30, 35, 40, 45, 50];
console.log(myArray[0]); // 10
console.log(myArray[-1]); // 50 

myArray.push(55); // adds 55 to the end of the array
console.log(myArray); 

myArray.pop(); // removes the last item from the array
console.log(myArray); 

myArray.unshift(5); // adds 5 to the beginning of the array
console.log(myArray);

myArray.forEach(function(num) {
    console.log(num * 3); // prints each number multiplied by 3
});

let doubledNumbers = myArray.map((num) =>{
    return num * 2; // creates a new array with each number multiplied by 2
});
console.log(doubledNumbers);

const passNum = myArray.filter((score) => {
    return score >= 25; // creates a new array with numbers greater than or equal to 25
});
console.log(passNum);

let topNum = myArray.find(s => s >= 30); // finds the first number greater than or equal to 30
console.log(topNum); // finds the first number greater than or equal to 30

let topNumIndex = myArray.findIndex(s => s >= 30);
console.log(topNumIndex); // finds the index of the first number greater than or equal to 30

console.log("Final original array:", myArray); // prints the final state of the original array
console.log("Array length:", myArray.length); // prints the length of the original array

