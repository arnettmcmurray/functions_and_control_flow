// === JSON Basics ===
// JSON = JavaScript Object Notation
// Used for storing and transferring data, especially with APIs.
// Always in string format, looks like a JS object but must be parsed before use.

const jsonString = `
{
  "name": "Arnett",
  "age": 30,
  "hobbies": ["coding", "music", "gaming"],
  "active": true
}
`;

console.log("Raw JSON string:", jsonString);

// --- Parse JSON (string -> object) ---
const user = JSON.parse(jsonString);
console.log("Parsed object:", user);
console.log("Name:", user.name);
console.log("First hobby:", user.hobbies[0]);

// --- Stringify JSON (object -> string) ---
const newUser = {
  name: "Dylan",
  age: 28,
  hobbies: ["teaching", "coding"],
  active: false,
};

const newJsonString = JSON.stringify(newUser);
console.log("Stringified JSON:", newJsonString);

// --- Nested JSON Example ---
const apiResponse = `
{
  "status": "ok",
  "data": {
    "id": 101,
    "title": "Intro to JavaScript",
    "tags": ["js", "coding", "bootcamp"]
  }
}
`;

const parsedResponse = JSON.parse(apiResponse);
console.log("API Response Title:", parsedResponse.data.title);
console.log("API Tags:", parsedResponse.data.tags);

// --- Array of Objects in JSON ---
const peopleJson = `
[
  { "name": "Alice", "age": 25 },
  { "name": "Bob", "age": 32 },
  { "name": "Charlie", "age": 28 }
]
`;

const people = JSON.parse(peopleJson);
people.forEach((p) => console.log(`${p.name} is ${p.age} years old`));

// --- Key Notes ---
// 1. JSON.parse(string) -> converts JSON string into a JS object.
// 2. JSON.stringify(object) -> converts JS object into a JSON string.
// 3. ******JSON must have double quotes around keys and string values.*******
// 4. Used everywhere in web dev: APIs, config files, storage.

// === Fetch Example (JSON with APIs) ===
// Simulated GET request to a placeholder API
// fetch() returns a Promise -> .then() handles the async response

fetch("https://jsonplaceholder.typicode.com/posts/1") //free dummy API
  .then((response) => response.json()) // parse JSON from response
  .then((data) => {
    console.log("Fetched post:", data);
    console.log("Post title:", data.title);
  })
  .catch((error) => {
    console.log("Error fetching data:", error);
  });

// Notes:
// - fetch() is built into browsers and returns a Promise
// - response.json() is also async, so it returns another Promise
// - chain with .then() to access data
// - use .catch() for error handling
// === Fetch Example with async/await ===
// Same request as above, but cleaner syntax using async/await

const fetchPost = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/2"
    );
    const data = await response.json();
    console.log("Fetched post (async/await):", data);
    console.log("Post title:", data.title);
  } catch (error) {
    console.log("Error fetching data:", error);
  }
};

fetchPost();

// Notes:
// - async functions let you use "await" to pause until Promise resolves
// - await works only inside async functions
// - try/catch is used for error handling
// === POST Request Example (sending JSON) ===
// Using async/await for cleaner flow

const createPost = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "Bootcamp Practice",
        body: "Learning fetch with JSON",
        userId: 1,
      }),
    });

    const data = await response.json();
    console.log("Created Post:", data);

    // Now do a GET to verify
    const getResponse = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${data.id}`
    );
    const fetched = await getResponse.json();
    console.log("Fetched after POST:", fetched);
  } catch (error) {
    console.log("Error with POST request:", error);
  }
};

createPost();

// Notes:
// - fetch() with method POST sends data
// - headers define content type as JSON
// - body must be stringified with JSON.stringify()
// - The follow-up GET shows how to retrieve what was created
// === PUT Request Example (replace whole resource) ===
const updatePost = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: 1,
          title: "Updated Title",
          body: "Replaced full post content",
          userId: 1,
        }),
      }
    );

    const data = await response.json();
    console.log("PUT (full update):", data);
  } catch (error) {
    console.log("Error with PUT request:", error);
  }
};

updatePost();

// === PATCH Request Example (partial update) ===
const patchPost = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "Patched Title Only",
        }),
      }
    );

    const data = await response.json();
    console.log("PATCH (partial update):", data);
  } catch (error) {
    console.log("Error with PATCH request:", error);
  }
};

patchPost();

// === DELETE Request Example ===
const deletePost = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "DELETE",
      }
    );

    console.log("DELETE status:", response.status);

    // Confirm resource removal with a GET
    const confirm = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const check = await confirm.json();
    console.log("GET after DELETE:", check);
  } catch (error) {
    console.log("Error with DELETE request:", error);
  }
};

deletePost();

// Notes:
// - PUT replaces the entire resource.
// - PATCH updates only the fields provided.
// - DELETE removes the resource (jsonplaceholder fakes it but still returns status 200).
// - Always check status codes and confirm with a GET if needed.
