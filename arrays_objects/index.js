// === Arrays of Objects ===
const students = [
  { name: "Arnett", age: 30, grade: "A" },
  { name: "Dylan", age: 28, grade: "B" },
  { name: "Barnie", age: 22, grade: "C" },
];

console.log("All students:", students);

// Access specific object
console.log("First student:", students[0].name, students[0].grade);

// === Looping over array of objects ===
for (let student of students) {
  console.log(
    `${student.name} is ${student.age} years old with grade ${student.grade}`
  );
}

// === Array methods on objects ===

// map → pull out names
const names = students.map((s) => s.name);
console.log("Names:", names);

// filter → get students with A grade
const topStudents = students.filter((s) => s.grade === "A");
console.log("Top Students:", topStudents);

// find → find Dylan
const dylan = students.find((s) => s.name === "Dylan");
console.log("Found Dylan:", dylan);

// reduce → average age
const avgAge = students.reduce((acc, s) => acc + s.age, 0) / students.length;
console.log("Average Age:", avgAge);

// some / every
console.log(
  "Any with grade A?",
  students.some((s) => s.grade === "A")
);
console.log(
  "All over 20?",
  students.every((s) => s.age > 20)
);

// === Nested objects inside array ===
const classes = [
  {
    course: "Math",
    teacher: "Mr. X",
    students: ["Alice", "Bob", "Charlie"],
  },
  {
    course: "Science",
    teacher: "Ms. Y",
    students: ["David", "Eva"],
  },
];
console.log("Classes:", classes);
console.log("Science teacher:", classes[1].teacher);
console.log("Math students:", classes[0].students);
