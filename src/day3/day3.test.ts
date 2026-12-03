import { A, B } from "./day3";

test("A returns 1 for small sq1", () => {
  const input = `#...#
.....
.....
.....
#...#`;

  expect(A(input)).toEqual(1);
});

test("A returns 1 for small sq2", () => {
  const input = `.#..#
.....
.....
.#..#
.....`;

  expect(A(input)).toEqual(1);
});

test("A returns 1 for small sq3", () => {
  const input = `.....
.....
.##..
.##..
.....`;

  expect(A(input)).toEqual(1);
});

test("A returns 1 for small sq4", () => {
  const input = `#.###
.##.#
##.##
.#.#.
.##.#`;

  expect(A(input)).toEqual(1);
});

test("A returns 2 for small sq1", () => {
  const input = `#..#
.##.
.##.
#..#`;

  expect(A(input)).toEqual(2);
});

test("A returns 2 for small sq2", () => {
  const input = `#...#
.....
..#.#
.....
#.#.#`;

  expect(A(input)).toEqual(2);
});

test("A returns 2 for small sq3", () => {
  const input = `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`;

  expect(A(input)).toEqual(2);
});

test("A returns 2 for small sq4", () => {
  const input = `.##..
.##.#
.....
#.##.
..##.`;

  expect(A(input)).toEqual(2);
});

test("A returns 5 for small sq1", () => {
  const input = `#.#.#
.....
#.#.#
.....
#.#.#`;

  expect(A(input)).toEqual(5);
});

test("A returns 30 for small sq1", () => {
  const input = `#####
#####
#####
#####
#####`;

  expect(A(input)).toEqual(30);
});

test("A returns correct answer for file", () => {
  expect(A()).toEqual(320);
});

//------- B

test("B returns 1 for small sq1", () => {
  const input = `#...#
.....
.....
.....
#...#`;

  expect(B(input)).toEqual(1);
});

test("B returns 1 for small sq2", () => {
  const input = `.#...
....#
.....
#....
...#.`;

  expect(B(input)).toEqual(1);
});

test("B returns 1 for small sq1", () => {
  const input = `..#..
.....
#...#
.....
..#..`;

  expect(B(input)).toEqual(1);
});

test("B returns 1 for small sq1", () => {
  const input = `....#..
.......
#......
.......
......#
.......
..#....`;

  expect(B(input)).toEqual(1);
});

test("B returns 1 for small sq1", () => {
  const input = `#...#
.....
.....
.....
#...#`;

  expect(B(input)).toEqual(1);
});
