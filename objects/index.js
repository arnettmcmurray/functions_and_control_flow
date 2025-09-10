// === Object Basics ===
const person = {
  name: "Arnett",
  age: 30,
  isStudent: true,
  hobbies: ["coding", "music", "gaming"],
};

console.log("Person object:", person);
console.log("Name (dot notation):", person.name);
console.log("Age (bracket notation):", person["age"]);
console.log("First hobby:", person.hobbies[0]);

// === Adding & Updating ===
person.location = "Chicago"; // add new property
person.age = 31; // update existing property
console.log("Updated person:", person);

// === Deleting ===
delete person.isStudent;
console.log("After delete:", person);

// === Looping Objects ===
console.log("Looping with for...in:");
for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}

console.log("Object.keys:", Object.keys(person));
console.log("Object.values:", Object.values(person));
console.log("Object.entries:", Object.entries(person));

// === Nested Objects ===
const student = {
  name: "Dylan",
  grades: {
    math: 90,
    science: 85,
    english: 88,
  },
};
console.log("Nested object:", student);
console.log("Math grade:", student.grades.math);

// === Methods inside Objects ===
const dog = {
  name: "Obi",
  breed: "Lab",
  bark() {
    return `${this.name} says woof!`;
  },
};
console.log(dog.bark());

// === Destructuring ===
const { name, breed } = dog;
console.log("Destructured →", name, breed);
