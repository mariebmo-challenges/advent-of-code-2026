import fs from "fs";
const file = fs.readFileSync("./src/day3/day3.txt", "utf8");

export function A(input: string | undefined = undefined): number {
  let amountOfSquares = 0;
  const usedInput = input ?? file;
  const matrix = usedInput
    .trim()
    .split("\n")
    .map((row) => row.split("").map((cell) => cell.trim()));

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const row = matrix[rowIndex];
    if (!row) break;

    for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
      const cell = row[columnIndex];
      if (!cell) break;
      if (cell === "#") {
        amountOfSquares += hasSquares(matrix, rowIndex, columnIndex);
      }
    }
  }
  return amountOfSquares;
}

function hasSquares(
  matrix: string[][],
  fromRow: number,
  fromColumn: number,
): number {
  const maxHeight = matrix.length - fromRow;
  const maxLength = matrix[fromRow]?.length - fromColumn;

  const lowestNum = Math.min(maxHeight, maxLength);

  let amountOfSquares = 0;
  for (let i = 1; i < lowestNum; i++) {
    let isSquare =
      matrix[fromRow + i][fromColumn] === "#" &&
      matrix[fromRow][fromColumn + i] === "#" &&
      matrix[fromRow + i][fromColumn + i] === "#";

    if (isSquare) amountOfSquares++;
  }

  return amountOfSquares;
}

export function B(input: string | undefined = undefined): number {
  return 0;
}

function hasSquaresWithRotate(
  matrix: string[][],
  fromRow: number,
  fromColumn: number,
): number {
  return 0;
}
