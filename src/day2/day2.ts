import fs from "fs";
const file = fs.readFileSync("./src/day2/day2.txt", "utf8");

export function A(input: string | undefined = undefined) {
  const charArr = input ? [...input] : [...file];
  let amountOfSteps: number = 0;

  const charValue: Record<string, number> = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
  };

  let prevChar = "r";

  for (const char of charArr) {
    let prevValue = charValue[prevChar];
    let currValue = charValue[char];

    if (!prevValue || !currValue) {
      console.log("No value");
      return;
    }

    let gap = currValue - prevValue;

    if (gap <= 0) {
      gap += 6;
    }

    console.log("from: " + prevChar + ", to: " + char + ". Distance: " + gap);

    amountOfSteps += gap;
    prevChar = char;
  }

  return amountOfSteps;
}
