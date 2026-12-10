try {
    // Code that might fail goes here
    let result = 10 / 0; // This will throw an error (division by zero)
    console.log(result);
    undefinedFunction(); // This will throw an error (undefined function)
    console.log("This line will NOT run");
}catch{
    // This runs ONLY if something goes wrong in the try block
    console.log("An error occurred." + error.message);  
}

console.log("The program continues here.");