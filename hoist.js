// === FUNCTION HOISTING DEMO ===

// Step 1: Function Declaration (hoisted)
console.log(hoistedFunction()); // ✅ Works before definition
function hoistedFunction() {
  return "I'm a hoisted function declaration";
}

// Step 2: Function Expression (not hoisted)
// console.log(expressionFunc()); // ❌ Uncommenting = ReferenceError
const expressionFunc = function () {
  return "I'm a function expression (not hoisted)";
};
console.log(expressionFunc()); // ✅ Works after definition

// Step 3: Arrow Function (same as expression)
// console.log(arrowFunc()); // ❌ Uncommenting = ReferenceError
const arrowFunc = () => "I'm an arrow function (not hoisted)";
console.log(arrowFunc()); // ✅ Works after definition

// === VARIABLE HOISTING DEMO ===

// Step 4: Var Hoisting
console.log(myVar); // undefined (declared but not initialized)
var myVar = "var is hoisted weirdly";
console.log(myVar); // ✅ Shows value after assignment

// Step 5: Let & Const Hoisting
// console.log(myLet);   // ❌ Uncommenting = ReferenceError
// console.log(myConst); // ❌ Uncommenting = ReferenceError
let myLet = "let is block-scoped";
const myConst = "const is block-scoped";
console.log(myLet, myConst); // ✅ Works here

// === BUTTON HOOKS FOR DEMO IN BROWSER ===

// Function Declaration demo
function runDeclaration() {
  alert(hoistedFunction()); // Works fine because declarations hoist
}

// Arrow Function demo
function runArrow() {
  try {
    // If you tried calling arrowFunc before it's defined, it'd fail
    alert(arrowFunc()); // Works (because defined before this call)
  } catch (err) {
    alert("Arrow function not hoisted: " + err);
  }
}

// Var demo
function runVar() {
  alert(
    "myVar before definition is 'undefined' due to hoisting.\nNow: " + myVar
  );
}

// Let/Const demo
function runLetConst() {
  try {
    alert(`myLet: ${myLet}, myConst: ${myConst}`);
  } catch (err) {
    alert("Error with let/const hoisting: " + err);
  }
}
