// === Assignment 2: Decision Making ===

// Positive, negative, or zero
const checkNumber = (number) => {
  if (number > 0) return "Positive";
  if (number < 0) return "Negative";
  return "Zero";
};

// Season by month
const getSeason = (month) => {
  if ([12, 1, 2].includes(month)) return "Winter";
  if ([3, 4, 5].includes(month)) return "Spring";
  if ([6, 7, 8].includes(month)) return "Summer";
  if ([9, 10, 11].includes(month)) return "Fall";
  return "Invalid month";
};

// Discount by age
const calculateDiscount = (age, price) => {
  if (age < 18) return price * 0.1;     // 10% of price
  if (age >= 65) return price * 0.2;    // 20% of price
  return 0;                             // no discount
};


// Tests
console.log("=== Decision Making Practice ===");
console.log("Number check:", checkNumber(5));
console.log("Number check:", checkNumber(-3));
console.log("Number check:", checkNumber(0));

console.log("Season check:", getSeason(6));
console.log("Season check:", getSeason(12));

console.log("Discount for 16-year-old, $100:", calculateDiscount(16, 100));
console.log("Discount for 70-year-old, $100:", calculateDiscount(70, 100));
console.log("Discount for 30-year-old, $100:", calculateDiscount(30, 100));
