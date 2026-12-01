import { A, B } from "./day1";
test("A returns the correct result", () => {
  let input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

  expect(A(input)).toBe(186276);
});

test("A returns the correct result with undefined input", () => {
  expect(A(undefined)).toBe(206750750);
});

test("B returns the correct result", () => {
  let input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

  expect(B(input)).toBe(193050);
});

test("B returns the correct result with undefined input", () => {
  expect(B(undefined)).toBe(25145320);
});
