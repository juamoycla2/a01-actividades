function readNumber(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim().replace(",", "."));
  return Number.isFinite(parsedNumber) ? parsedNumber : null;
}

function formatEuros(amount) {
  return `${amount.toFixed(2)} €`;
}

const basePrice = readNumber("Precio sin IVA:");
const vatPercentage = readNumber("Porcentaje de IVA (por ejemplo 21):");

if (basePrice === null || basePrice < 0) {
  alert("Precio no válido: debe ser un número mayor o igual que 0.");
} else if (vatPercentage === null || vatPercentage < 0 || vatPercentage > 100) {
  alert("IVA no válido: debe ser un número entre 0 y 100.");
} else {
  const vatAmount = basePrice * (vatPercentage / 100);
  const finalPrice = basePrice + vatAmount;

  alert(
    [
      `Precio base: ${formatEuros(basePrice)}`,
      `IVA (${vatPercentage} %): ${formatEuros(vatAmount)}`,
      `Precio final: ${formatEuros(finalPrice)}`,
    ].join("\n")
  );
}
