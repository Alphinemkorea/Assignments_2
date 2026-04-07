const greet = (name = "Guest") => `Hello, ${name}!`;

console.log(greet("Brian")); // Hello, Brian!
console.log(greet());        // Hello, Guest!

