import fs from "fs";
const file = fs.readFileSync("./src/day1/day1.txt", "utf8");

export function A(input: string | undefined): number {
  let amountOfIds: Record<string, number> = {};

  const lines = input ? input.split("\n") : file.split("\n");

  for (const line of lines) {
    const id = line.trim();
    if (id.length === 0) continue;

    if (amountOfIds[id]) {
      amountOfIds[id]++;
    } else {
      amountOfIds[id] = 1;
    }
  }

  const sortedIds = Object.entries(amountOfIds)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);

  return sortedIds.length >= 3
    ? parseInt(sortedIds[0] ?? "0") *
        parseInt(sortedIds[1] ?? "0") *
        parseInt(sortedIds[2] ?? "0")
    : 0;
}

export function B(input: string | undefined): number {
  let amountOfIds: Record<string, number> = {};

  const lines = input ? input.split("\n") : file.split("\n");

  for (const line of lines) {
    const id = line.trim();
    if (id.length === 0) continue;

    if (amountOfIds[id]) {
      amountOfIds[id]++;
    } else {
      amountOfIds[id] = 1;
    }
  }

  const sortedIds = Object.entries(amountOfIds)
    .sort((a, b) => a[1] - b[1])
    .map(([id]) => id);

  return sortedIds.length >= 3
    ? parseInt(sortedIds[0] ?? "0") *
        parseInt(sortedIds[1] ?? "0") *
        parseInt(sortedIds[2] ?? "0")
    : 0;
}
