const products = [
  { id: 1, name: "Monitor", price: 180, stock: 4 },
  { id: 2, name: "Keyboard", price: 35, stock: 0 },
  { id: 3, name: "Mouse", price: 20, stock: 12 },
  { id: 4, name: "Webcam", price: 55, stock: 3 },
]
const EXPENSIVE_PRICE_THRESHOLD = 150

function findProductById(productId) {
  return products.find((product) => product.id === productId)
}

const productWithIdThree = findProductById(3)
const missingProduct = findProductById(99)
const productsInStock = products.filter((product) => product.stock > 0)
const productNames = products.map((product) => product.name)
const hasExpensiveProduct = products.some((product) => product.price > EXPENSIVE_PRICE_THRESHOLD)
const allPricesArePositive = products.every((product) => product.price > 0)

console.log("Producto con id 3:", productWithIdThree)
console.log("Producto con id 99:", missingProduct ?? "No encontrado")
console.log("Con stock:", productsInStock)
console.log("Nombres:", productNames)
console.log(`¿Alguno cuesta más de ${EXPENSIVE_PRICE_THRESHOLD} €? ${hasExpensiveProduct}`)
console.log(`¿Todos los precios son positivos? ${allPricesArePositive}`)
console.log("Array original sin modificar:", products)
