import { readFileSync } from "node:fs";

const sequence = "roygbv";
const indexes = new Map();
for (let i = 0; i < sequence.length; i++) {
  indexes.set(sequence[i], i);
}

const program = readFileSync("./input.txt", "utf8").split("\n")[0].split("");
// obbvb

const calculateDistance = (program) => {
  let distance = 0;
  let currentLetter = sequence[0];
  for (let nextLetter of program) {
    if (indexes.get(nextLetter) > indexes.get(currentLetter)) {
      distance += indexes.get(nextLetter) - indexes.get(currentLetter);
    } else {
      distance +=
        indexes.get(nextLetter) + (sequence.length - indexes.get(currentLetter));
    }
    currentLetter = nextLetter;
  }
  return distance;
}

console.log(`Part 1: ${calculateDistance(program)}`);

const order = sequence.slice(1) + sequence[0];
const reorderedProgram = program.toSorted((a, b) => {
  return order.indexOf(b) - order.indexOf(a);
});

console.log(`Part 2: ${calculateDistance(reorderedProgram)}`);
