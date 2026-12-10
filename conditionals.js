// if statement
let age = 40;
if (age > 18){
    console.log("You are an adult");
}else {
    console.log("You are a minor");
}

let score = 85;
if (score >= 70){
    console.log("Grade A");
}else if(score >= 60 && score < 70){ //60 -69
    console.log("Grade B")
}else if(score >= 50 && score < 60){ //50 -59
    console.log("Grade C")
}else {
    console.log("Grade F");
}


let signUpName = "David";
let signUpPassword = "1223456l7";

if (signUpName === "David" && signUpPassword === "12234567"){
    console.log(`Welcome ${signUpName}`);
}else if(signUpName !== "David" || signUpPassword === "12234567"){
    console.log("Invalid sign up name");
}else if(signUpName === "David" || signUpPassword !== "12234567"){
    console.log("Invalid Password");
}else {
    console.log("Invalid credentials")
}

let votersCard = true;
let citizen = true;

if (votersCard && citizen){
    console.log("You are eligible to vote");
}else if(!votersCard){
    console.log("Get a voters card");
}else if(!citizen){
    console.log("Get the right citizenship");
}else{
    console.log("You are not eligible to vote")
}