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

export function B(input: string | undefined = undefined) {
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

  //should sort r -> v -> b -> g -> y -> o
  const sortedArr = sortCharacters(charArr, "rvbgyo");

  let prevChar = "r";

  for (const char of sortedArr) {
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

function sortCharacters(chars: string[], order: string): string[] {
  const rank = new Map<string, number>();
  for (let i = 0; i < order.length; i++) {
    const orderChar = order[i];
    if (orderChar) {
      rank.set(orderChar, i);
    }
  }

  return [...chars].sort((a, b) => {
    const rankA = rank.get(a) ?? Number.POSITIVE_INFINITY;
    const rankB = rank.get(b) ?? Number.POSITIVE_INFINITY;

    if (rankA !== rankB) {
      return rankA - rankB;
    }
    return a.localeCompare(b);
  });
}
