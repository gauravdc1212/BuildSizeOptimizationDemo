console.log("math file loaded");

export const add = (a: number, b: number) => {
  return a + b;
};

export const heavyData = Array.from(
  { length: 1000000 },
  (_, index) => ({
    id: index,
    value: `Large unused string ${index}`,
  })
);