// === Loop Examples ===

// 1. Basic For Loop
// Runs a set number of times, counting with i.
for (let i = 1; i <= 5; i++) {
  console.log("For Loop i =", i);
}

// 2. While Loop
// Runs until a condition is false.
let count = 1;
while (count <= 5) {
  console.log("While Loop count =", count);
  count++;
}

// 3. Do...While Loop
// Always runs at least once, then checks condition.
let num = 1;
do {
  console.log("Do...While num =", num);
  num++;
} while (num <= 5);

// 4. For...of Loop
// Used to loop over arrays directly.
const fruits = ["apple", "banana", "cherry"];
for (let fruit of fruits) {
  console.log("For...of fruit =", fruit);
}

// 5. forEach (array method)
// Cleaner array loop, takes a callback function.
fruits.forEach((fruit, index) => {
  console.log(`forEach fruit[${index}] =`, fruit);
});

// 6. Break & Continue
// Break exits loop, continue skips to next iteration.
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    console.log("Breaking at 5");
    break;
  }
  if (i % 2 === 0) {
    continue; // skip even numbers
  }
  console.log("Odd number =", i);
}
