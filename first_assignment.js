/*
1. Movie Ticket Pricing
A cinema charges customers based on their age:
Below 12: ₦1,000
12–17: ₦1,500
18 and above: ₦2,500
Declare an age variable and write a program that displays the appropriate ticket price.
*/

let age // variable declaration
age = 5; // assigning value to the variable age
const symbol = "\u20A6"; // introducing the naira symbol

if (age < 12){
    console.log(`Ticket Price: ${symbol}1000`);
}else if (age >= 12 && age <18){
    console.log(`Ticket Price: ${symbol}1500`);
}else {
    console.log(`Ticket Price: ${symbol}2,500`);
}


/*
2. Temperature Checker
Declare a variable called temperature.
Write a program that checks:
Below 20: "It's cold."
20–30: "The weather is warm."
Above 30: "It's hot."
*/

let temperature = "18"; // declaring and assigning value to the variable temperature

if (temperature < 20){
    console.log("It's cold.");
}else if (temperature >= 20 && temperature <30){
    console.log("The weather is warm.");
}else {
    console.log("It's hot");
}


/*
3. Delivery Fee Calculator
An online store charges delivery fees based on the order amount:
₦50,000 and above: Free delivery.
₦20,000–₦49,999: ₦1,000 delivery fee.
Below ₦20,000: ₦2,000 delivery fee.
Declare an order amount and display the appropriate delivery fee.
*/

let orderAmount = "19000"

if (orderAmount < 20000){
    console.log(`Delivery Fee: ${symbol}2000`);
} else if (orderAmount >= 20000 && orderAmount < 50000){
    console.log(`Delivery Fee: ${symbol}1000`);
} else {
    console.log("Free Delivery");
}

/*
4. Employee Salary Bonus
An employee receives a bonus based on years of service:
10 years and above: 20% bonus.
5–9 years: 10% bonus.
Below 5 years: No bonus.
Declare variables for the employee's salary and years of service. Calculate and display the bonus amount.
*/

let employeeSalary = 1000000;
let yearsOfService = 5;

if (yearsOfService < 5){
    console.log("No bonus");
} else if (yearsOfService >= 5 && yearsOfService < 10) {
    console.log(`Your Bonus is: ${symbol}${10 / 100 * employeeSalary}`);
} else {
    console.log(`Your Bonus is: ${symbol}${20 / 100 * employeeSalary}`);
}


/*
5. Water Tank Status
Declare a variable called waterLevel representing the percentage of water in a tank.
Write a program that displays:
0–20: "Water level is low."
21–70: "Water level is moderate."
71–100: "Water tank is almost full."
*/

let waterLevel = 70;

if (waterLevel <= 20){
    console.log("Water level is low.");
} else if (waterLevel >= 21 && waterLevel <= 70) {
    console.log("Water level is moderate.");
} else {
    console.log("Water tank is almost full.");
}