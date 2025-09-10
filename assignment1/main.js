// === Assignment 1: Function Basics ===

// Function declaration
function calculateArea(length, width) {
  return length * width;
}

// Function expression
const calculatePerimeter = function (length, width) {
  return 2 * (length + width);
};

// Arrow function
const calculateDiagonal = (length, width) =>
  Math.sqrt(length ** 2 + width ** 2);

// Test values
let length = 5;
let width = 3;

console.log("=== Rectangle Calculations ===");
console.log(`Length: ${length}, Width: ${width}`);
console.log(`Area: ${calculateArea(length, width)}`);
console.log(`Perimeter: ${calculatePerimeter(length, width)}`);
console.log(`Diagonal: ${calculateDiagonal(length, width).toFixed(2)}`);
