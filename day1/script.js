import { readFileSync } from "node:fs";

const input = readFileSync("./input.txt", "utf8")
  .split("\n")
  .map((line) => +line);

const occurrences = new Map();
for (let n of input) {
  occurrences.set(n, occurrences.has(n) ? occurrences.get(n) + 1 : 1);
}

const sorted = [...occurrences].sort((a, b) => b[1] - a[1]);
const topThree = sorted.slice(0, 3).map(([value, _]) => value);
const result1 = topThree.reduce(
  (accumulator, result) => accumulator * result,
  1,
);

console.log(`Part 1: ${result1}`);

const lastThree = sorted.slice(-3).map(([value, _]) => value);
const result2 = lastThree.reduce(
  (accumulator, result) => accumulator * result,
  1
);

console.log(`Part 2: ${result2}`);
