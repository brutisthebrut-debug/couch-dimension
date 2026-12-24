import { randomBytes, pbkdf2Sync } from "node:crypto";

const ITERATIONS = 100000;

async function readPasscode() {
  if (!process.stdin.isTTY) {
    throw new Error("Run this in an interactive terminal so the passphrase is not piped through shell history.");
  }
  process.stderr.write("Type passcode, input hidden: ");
  process.stdin.setRawMode(true);
  process.stdin.resume();
  let value = "";
  try {
    for await (const chunk of process.stdin) {
      for (const char of chunk.toString("utf8")) {
        if (char === "\r" || char === "\n") {
          process.stderr.write("\n");
          return value;
        }
        if (char === "\u0003" || char === "\u0004") throw new Error("cancelled");
        if (char === "\u007f" || char === "\b") value = [...value].slice(0, -1).join("");
        else value += char;
      }
    }
  } finally {
    process.stdin.setRawMode(false);
    process.stdin.pause();
  }
  return value;
}

const passcode = await readPasscode();
if (passcode.length < 16 || passcode.length > 128) {
  console.error("Use a unique passphrase of 16 to 128 characters. Five unrelated words plus a number is a good shape.");
  process.exit(2);
}
const salt = randomBytes(16);
const hash = pbkdf2Sync(passcode, salt, ITERATIONS, 32, "sha256");
console.log(`pbkdf2-sha256$${ITERATIONS}$${salt.toString("hex")}$${hash.toString("hex")}`);
