console.log("Hello from JS");

// === Function Declaration (hoisted) ===
function firstFunc() {
  return "Hello, World";
}
console.log(firstFunc());

// === Parameters (function variables) ===
function greet(name) {
  return `Hello ${name}`;
}
console.log(greet("Arnett")); // Arnett is the argument
console.log(greet("Barnie"));

// === Function Expression (modern) ===
const greetExpressionFunc = function (name) {
  return `Hello ${name}`;
};
console.log(greetExpressionFunc("Billy"));

// === Arrow Function DO THIS ONE GET USED TO IT===
const greetArrow = (name) => {
  // can have multiple functions (firstName, lastName)
  return `Hello ${name}`;
};
console.log(greetArrow("Frank"));

// === Short-hand Arrow Function ===
const greetShort = (name) => `Hello ${name}`;
console.log(greetShort("Shorty"));
