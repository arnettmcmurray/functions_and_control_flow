// === Full CRUD Demo with Fetch ===
// This file demonstrates Create, Read, Update, and Delete using fetch()
// against https://jsonplaceholder.typicode.com (a free fake API).
// jsonplaceholder does not persist changes — it fakes responses,
// but the syntax and flow are exactly the same as with a real API.
// Use this strictly for practice and reference.

// === Full CRUD Demo Runner ===
const runCRUD = async () => {
  try {
    // CREATE (POST)
    const createRes = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Bootcamp CRUD Demo",
          body: "Post created during full CRUD demo",
          userId: 99,
        }),
      }
    );
    const created = await createRes.json();
    console.log("POST created:", created);

    // READ (GET newly created resource)
    const readRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${created.id}`
    );
    const read = await readRes.json();
    console.log("GET after POST:", read);

    // UPDATE (PUT - full replacement)
    const putRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${created.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: created.id,
          title: "Updated with PUT",
          body: "This replaces the original post",
          userId: 99,
        }),
      }
    );
    const putData = await putRes.json();
    console.log("PUT (full update):", putData);

    // UPDATE (PATCH - partial change)
    const patchRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${created.id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Patched Title Only",
        }),
      }
    );
    const patched = await patchRes.json();
    console.log("PATCH (partial update):", patched);

    // DELETE
    const deleteRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${created.id}`,
      {
        method: "DELETE",
      }
    );
    console.log("DELETE status:", deleteRes.status);

    // Confirm removal
    const confirmRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${created.id}`
    );
    const confirmData = await confirmRes.json();
    console.log("GET after DELETE:", confirmData);
  } catch (err) {
    console.log("Error in CRUD demo:", err);
  }
};

runCRUD();

// Notes:
// - This runs through all CRUD operations in one sequence.
// - jsonplaceholder fakes persistence (you "create" and "update" but nothing is really stored).
// - Still works great for practicing the syntax and flow.
