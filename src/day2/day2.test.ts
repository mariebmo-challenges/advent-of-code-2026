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

//-------

test("B returns the correct result 1", () => {
  const input = `rybryb`;

  expect(B(input)).toEqual(32);
});

test("B returns the correct result 2", () => {
  const input = `vrvbvg`;

  expect(B(input)).toEqual(33);
});

test("B returns the correct result 2", () => {
  const input = `groovyyoyo`;

  expect(B(input)).toEqual(55);
});

test("B returns the correct result 2", () => {
  const input = `roygbvroygbvroygbv`;

  expect(B(input)).toEqual(103);
});

test("B returns the correct file", () => {
  const input = `roygbvroygbvroygbv`;

  expect(B()).toEqual(6337);
});
