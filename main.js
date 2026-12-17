const {add , subtract} = require("./module.js");

const times = require("./module.js").default;

console.log(add(5, 3)); // Output: 8
console.log(subtract(5, 3)); // Output: 2
console.log(times(5, 3)); // Output: 15