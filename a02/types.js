const sampleValues = [
  42,
  12345678901234567890n,
  "Hola",
  true,
  null,
  undefined,
  Symbol("id"),
  { course: "DAM" },
];

for (const value of sampleValues) {
  console.log(value, "->", typeof value);
}

console.log("alert ->", typeof alert);
