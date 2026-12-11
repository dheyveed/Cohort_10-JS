try {
    // Code that might fail goes here
    let result = 10 / 0; // This will throw an error (division by zero)
    console.log(result);
    undefinedFunction(); // This will throw an error (undefined function)
    console.log("This line will NOT run");
}catch(error){
    // This runs ONLY if something goes wrong in the try block
    // console.log("An error occurred." + error.message);  // TypeError: undefinedFunction is not defined
    // console.log("Error name is: " + error.name); // Cannot read properties of undefined (reading 'stack')
   // console.log("Error stack trace: " + error.stack); // Full details of the error
}finally{
    // This runs regardless of whether an error occurred or not
    console.log("Loading complete. Closing connection.");
}

console.log("The program continues here.");

// CUSTOM ERRORs HANDLING

function registerStudent(name, age) {
    try {
        if (!name || name.trim() === "") {
            throw new Error("Name cannot be empty!");
        }if (age < 16 || age > 60) {
            throw new Error("Age must be between 16 and 60. Got: " + age);
        }
        console.log("Student registered: " + name + ", Age: " + age);
    } catch (error) {
        console.log("Registration failed: " + error.message);
    }
}

registerStudent("Bola Okafor", 22); // Student registered: Bola Okafor, Age: 22

registerStudent("", 22);            // Registration failed: Name cannot be empty!

registerStudent("Kemi", 12);        // Registration failed: Age must be between 16 and 60.