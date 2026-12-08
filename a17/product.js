const product = {
  name: "Teclado mecánico",
  price: 59.99,
  stock: 10,
};

function showProduct(title, productToShow) {
  console.log(title);
  for (const propertyName in productToShow) {
    console.log(`  ${propertyName}: ${productToShow[propertyName]}`);
  }
}

console.log(`Nombre: ${product.name}`);
console.log(`Precio: ${product["price"]} €`);
console.log(`Stock: ${product.stock}`);

product.category = "Periféricos";
console.log(`¿Tiene category? ${"category" in product}`);
showProduct("Tras añadir category:", product);

product.stock = 7;
delete product.category;
console.log(`¿Tiene category? ${"category" in product}`);
console.log(`¿Tiene discount? ${"discount" in product}`);
showProduct("Tras modificar stock y eliminar category:", product);
