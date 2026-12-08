function readPositiveInteger(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim());
  return Number.isInteger(parsedNumber) && parsedNumber > 0 ? parsedNumber : null;
}

function analyzeRange(limit) {
  let evenCount = 0;
  let oddCount = 0;
  let multiplesOfThreeSum = 0;

  for (let currentNumber = 1; currentNumber <= limit; currentNumber++) {
    const isEven = currentNumber % 2 === 0;
    console.log(`${currentNumber} es ${isEven ? "par" : "impar"}`);

    if (isEven) {
      evenCount++;
    } else {
      oddCount++;
    }

    if (currentNumber % 3 === 0) {
      multiplesOfThreeSum += currentNumber;
    }
  }

  console.log(`Pares: ${evenCount}`);
  console.log(`Impares: ${oddCount}`);
  console.log(`Suma de múltiplos de 3: ${multiplesOfThreeSum}`);
}

const limit = readPositiveInteger("Introduce un número entero positivo (n):");

if (limit === null) {
  alert("Entrada no válida: introduce un número entero mayor que 0.");
} else {
  analyzeRange(limit);
}
