// === Assignment 3: Loop Practice ===

// Multiplication table
const multiplicationTable = (number) => {
  console.log(`=== Multiplication Table for ${number} ===`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
};

// Sum array
const sumArray = (numbers) => {
  let sum = 0;
  for (let num of numbers) sum += num;
  return sum;
};

// Find largest number
const findLargest = (numbers) => {
  let largest = numbers[0];
  for (let num of numbers) if (num > largest) largest = num;
  return largest;
};

// Print numbers 1–100, skip multiples of 7
const printNumbersSkipSeven = () => {
  for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0) continue;
    console.log(i);
  }
};

// Tests
console.log("=== Loop Practice ===");
multiplicationTable(5);

console.log("\n=== Array Sum ===");
const testNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(`Sum of ${testNumbers}: ${sumArray(testNumbers)}`);

console.log("\n=== Find Largest ===");
console.log(`Largest in ${testNumbers}: ${findLargest(testNumbers)}`);

console.log("\n=== Numbers 1-100 (skip multiples of 7) ===");
printNumbersSkipSeven();
