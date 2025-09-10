// === Array Basics ===
const fruits = ["apple", "banana", "cherry"];
console.log("Fruits array:", fruits);
console.log("First fruit:", fruits[0]);
console.log("Length:", fruits.length);

// === Adding & Removing ===
fruits.push("orange"); // add to end
console.log("After push:", fruits);

fruits.pop(); // remove from end
console.log("After pop:", fruits);

fruits.unshift("kiwi"); // add to start
console.log("After unshift:", fruits);

fruits.shift(); // remove from start
console.log("After shift:", fruits);

// === Looping Arrays ===
for (let i = 0; i < fruits.length; i++) {
  console.log("For loop fruit:", fruits[i]);
}

for (let fruit of fruits) {
  console.log("For...of fruit:", fruit);
}

fruits.forEach((fruit, idx) => {
  console.log(`forEach [${idx}]:`, fruit);
});

// === Array Methods ===
const numbers = [1, 2, 3, 4, 5, 6];

// map → transform array
const doubled = numbers.map((n) => n * 2);
console.log("Doubled:", doubled);

// filter → keep only evens
const evens = numbers.filter((n) => n % 2 === 0);
console.log("Evens:", evens);

// reduce → sum array
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);

// find → first match
const firstOver3 = numbers.find((n) => n > 3);
console.log("First > 3:", firstOver3);

// some / every
console.log(
  "Any > 5?",
  numbers.some((n) => n > 5)
);
console.log(
  "All > 0?",
  numbers.every((n) => n > 0)
);
