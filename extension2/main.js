// === Extension 2: Password Generator ===

// Arrow function, consistent with Dylan's "arrow-first" push
const generatePassword = (length, includeSymbols = true) => {
  const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}<>?";
  let chars = letters + numbers;

  if (includeSymbols) chars += symbols;

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  return password;
};

// === Test Runs ===
console.log("=== Password Generator ===");
console.log("8-char password:", generatePassword(8));
console.log("12-char password (no symbols):", generatePassword(12, false));
console.log("16-char password (with symbols):", generatePassword(16, true));
