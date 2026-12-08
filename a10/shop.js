const DISCOUNT_PERCENTAGES = {
  JS10: 10,
  JS20: 20,
};
const DEFAULT_NAME = "Invitado";

function readNumber(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim().replace(",", "."));
  return Number.isFinite(parsedNumber) ? parsedNumber : null;
}

function formatAmount(amount) {
  return amount.toFixed(2).replace(".", ",");
}

function getDiscountPercentage(rawCode) {
  const normalizedCode = (rawCode ?? "").trim().toUpperCase();
  return Object.hasOwn(DISCOUNT_PERCENTAGES, normalizedCode) ? DISCOUNT_PERCENTAGES[normalizedCode] : 0;
}

function buildPurchaseSummary() {
  const customerName = prompt("Nombre del cliente:")?.trim() || DEFAULT_NAME;

  const unitPrice = readNumber("Precio del producto:");
  if (unitPrice === null || unitPrice <= 0) {
    return "Precio no válido: debe ser un número mayor que 0.";
  }

  const quantity = readNumber("Cantidad:");
  if (quantity === null || !Number.isInteger(quantity) || quantity < 1) {
    return "Cantidad no válida: debe ser un número entero mayor o igual que 1.";
  }

  const discountPercentage = getDiscountPercentage(prompt("Código de descuento (opcional):"));
  const subtotal = unitPrice * quantity;
  const savings = subtotal * (discountPercentage / 100);
  const total = subtotal - savings;

  return [
    `Cliente: ${customerName}`,
    `Precio: ${formatAmount(unitPrice)} €`,
    `Cantidad: ${quantity}`,
    `Subtotal: ${formatAmount(subtotal)} €`,
    `Descuento: ${discountPercentage} %`,
    `Ahorro: ${formatAmount(savings)} €`,
    `TOTAL: ${formatAmount(total)} €`,
  ].join("\n");
}

const purchaseSummary = buildPurchaseSummary();
console.log(purchaseSummary);
alert(purchaseSummary);
