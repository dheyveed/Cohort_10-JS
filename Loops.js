// For loop repeats a block of code a specific number of times.

//For Loop Structure


for (let i = 1; i <= 5; i++) {
    console.log(i);
    
}

for (let x = 0; x <= 12; x++){
    console.log("Count: " + x)
}

for (let y = 0; y <= 20; y++){
    console.log(`2 times ${y} = ${y * 2}`)
}

for (let z = 0; z <= 10; z++){
    console.log(z)
}

// Arrays: is a non primitive datatype used to store a list of items. It uses index position

let arrayOfNames = ["Esther", "John", "Josh", "titi"]
console.log(arrayOfNames[1])
console.log(arrayOfNames[2])
console.log(arrayOfNames[3])
console.log(arrayOfNames.length)
console.log(arrayOfNames)

for (let names = 0; names < arrayOfNames.length; names++){
    console.log(arrayOfNames[names])
}


let arrayOfItems = ["Rice", "Beans", "Garri", "Yam"]

for (let items = 0 ; items<arrayOfItems.length; items++){
  console.log(`I need ${arrayOfItems[items]}`)
}

// While Loop: Keeps running as long as the condition is true

let students = ["Esther", "Adebimpe", "Josh", "Titi", "DOMINION", "Clinton"]
let i = 0;
while (i < students.length) {
    console.log(students[i])
    i++
}