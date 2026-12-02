import { A, B } from "./day2";

test("A returns the correct result", () => {
  const input = `obbvb`;

  expect(A(input)).toEqual(16);
});

test("A returns the correct result sm", () => {
  const input = `roygbv`;

  expect(A(input)).toEqual(11);
});

test("A returns the correct result sm2", () => {
  const input = `vbgyor`;

  expect(A(input)).toEqual(30);
});

test("A returns the correct result sm3", () => {
  const input = `vvvvvv`;

  expect(A(input)).toEqual(35);
});

test("A returns the correct result for file", () => {
  expect(A()).toEqual(3895);
});
