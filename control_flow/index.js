// === Control Flow Examples ===

// Simple if/else
const bouncer = (age) => {
  if (age >= 18) {
    return "Adult";
  } else {
    return "Minor";
  }
};

console.log("Bouncer age 18 →", bouncer(18));
console.log("Bouncer age 12 →", bouncer(12));

// Else-if chain
const letterGrade = (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
};

console.log("Grade 100 →", letterGrade(100));
console.log("Grade 85 →", letterGrade(85));
console.log("Grade 72 →", letterGrade(72));
console.log("Grade 50 →", letterGrade(50));

// Switch is another way to handle multiple conditions.
// Cleaner than a long chain of else/if if you’re matching exact values.

const getDayName = (dayNumber) => {
  switch (dayNumber) {
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    case 7:
      return "Sunday";
    default:
      return "Invalid day number (must be 1–7)";
  }
};

// Tests
console.log("Day 1 →", getDayName(1));  // can also be written as console.log(getDayName(10)) etc 10 gives invalid
console.log("Day 5 →", getDayName(5));
console.log("Day 7 →", getDayName(7));
console.log("Day 9 →", getDayName(9));

// === Ternary Operator ===
// Quick shorthand for simple if/else.
// Format: condition ? valueIfTrue : valueIfFalse

const canDrink = (age) => age >= 21 ? "Yes" : "No";

console.log("Can 20yo drink? →", canDrink(20));
console.log("Can 25yo drink? →", canDrink(25));

// === Ternary Operator Example 2===
// Inline if statement: condition ? trueResult : falseResult

const getForecast = (temp) => {
  return temp >= 70 ? "Warm" : "Cold";
};

// Tests
console.log("Forecast 75 →", getForecast(75)); // Warm.     anytime youre using more than two conditions just switch to if statement
console.log("Forecast 60 →", getForecast(60)); // Cold


// === Nested Ternary Example ===
// Not always pretty, but useful for compact grading logic.

const gradeTernary = (score) =>
  score >= 90 ? "A" :
  score >= 80 ? "B" :
  score >= 70 ? "C" : "F";

console.log("Ternary Grade 95 →", gradeTernary(95));
console.log("Ternary Grade 65 →", gradeTernary(65));

// === Logical Operators (AND / OR) ===
// Good for control flow decisions.

const loginCheck = (username, password) => {
  if (username === "admin" && password === "1234") {
    return "Access granted";
  } else if (username === "admin" || password === "1234") {
    return "Partial match (check credentials)";
  } else {
    return "Access denied";
  }
};

console.log("Login test admin/1234 →", loginCheck("admin", "1234"));
console.log("Login test admin/wrong →", loginCheck("admin", "wrong"));
console.log("Login test guest/wrong →", loginCheck("guest", "wrong"));
