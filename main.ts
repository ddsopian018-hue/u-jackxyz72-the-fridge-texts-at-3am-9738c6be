import * as fs from "node:fs";
import * as path from "node:path";

// The fridge stops pretending: it audits the shelf at 3am and names
// the gap between the meal-prep story and the empty ice-cream tub.
// Inventory first, accusation second — the alibi line lands because
// the evidence list has already convicted the owner.
const evidence: string[] = [
  "Sunday meal prep untouched",
  "ice cream gone",
  "kale performing for guests",
];

const audit = `3am inventory: ${evidence.join(", ")}.`;
const verdict = "I'm not your fridge anymore, I'm your alibi.";
const textMessage = [audit, verdict].join(" ");

function destinationFolder(): string {
  const fromEnv = process.env["MAKEFUN_OUTPUT_DIR"];
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function deliver(message: string): void {
  const folder = destinationFolder();
  fs.mkdirSync(folder, { recursive: true });
  const target = path.resolve(folder, "entry.txt");
  fs.writeFileSync(target, `${message}\n`, "utf8");
}

deliver(textMessage);
