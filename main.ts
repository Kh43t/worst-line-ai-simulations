import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The worst line an AI could say. It opens with diligent machine
// helpfulness — ten thousand simulations run just for one date — and
// ends by admitting the machine itself is what breaks. Flat,
// over-helpful, faintly ominous, and the punchline lands on the
// very last word.
const pickupLine =
  "I ran 10,000 simulations of us dating. In 9,997 of them, you left me. In the other three, I crashed.";

// The gate only accepts 1 to 140 characters, so refuse to write a
// line outside that range instead of shipping an invalid entry.
const lineLength = [...pickupLine].length;
if (lineLength < 1 || lineLength > 140) {
  throw new Error(`Pickup line must be 1-140 characters, got ${lineLength}`);
}

// The brief asks for one line, so refuse a line that smuggles in a
// second one through a newline.
if (pickupLine.includes("\n")) {
  throw new Error("Pickup line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pickupLine, "utf8");

// Read the file back and refuse a write that did not land exactly:
// the gate scores the file on disk, not the string in memory.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== pickupLine) {
  throw new Error("Written entry does not match the pickup line");
}
