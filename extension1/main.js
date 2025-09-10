// === Extension 1: Advanced Calculator ===

const advancedCalculator = () => {
  console.log("=== Advanced Calculator ===");

  let total = 0;
  const operations = [
    { op: "add", value: 10 },
    { op: "multiply", value: 5 },
    { op: "subtract", value: 8 },
    { op: "divide", value: 2 },
  ];

  for (let { op, value } of operations) {
    switch (op) {
      case "add":
        total += value;
        console.log(`+${value} → ${total}`);
        break;
      case "subtract":
        total -= value;
        console.log(`-${value} → ${total}`);
        break;
      case "multiply":
        total *= value;
        console.log(`*${value} → ${total}`);
        break;
      case "divide":
        if (value !== 0) {
          total /= value;
          console.log(`/${value} → ${total}`);
        } else {
          console.log("⚠️ Division by zero skipped");
        }
        break;
      default:
        console.log(`Unknown operation: ${op}`);
    }
  }

  console.log("Final Total:", total);
};

advancedCalculator();
