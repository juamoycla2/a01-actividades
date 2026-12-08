const inventory = {
  monitor: 8,
  keyboard: 15,
  mouse: 20,
};

function countTotal(stockByProduct) {
  let totalUnits = 0;
  for (const productName in stockByProduct) {
    totalUnits += stockByProduct[productName];
  }
  return totalUnits;
}

const inventoryCopy = { ...inventory };
inventoryCopy.monitor = 3;

console.log("Original:", inventory, "Total:", countTotal(inventory));
console.log("Copia:", inventoryCopy, "Total:", countTotal(inventoryCopy));

