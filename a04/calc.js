function readNumber(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim().replace(",", "."));
  return Number.isFinite(parsedNumber) ? parsedNumber : null;
}

function describeParity(number) {
  if (!Number.isInteger(number)) {
    return `${number} no es entero, no se puede decir si es par o impar`;
  }
  return `${number} es ${number % 2 === 0 ? "par" : "impar"}`;
}

function describeComparison(firstNumber, secondNumber) {
  if (firstNumber === secondNumber) {
    return "Los dos números son iguales";
  }
  const largerNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
  return `El mayor es ${largerNumber}`;
}

function buildCalculationReport(firstNumber, secondNumber) {
  const isDivisionPossible = secondNumber !== 0;
  const divisionError = "no se puede dividir entre cero";

  return [
    `Suma: ${firstNumber + secondNumber}`,
    `Resta: ${firstNumber - secondNumber}`,
    `Producto: ${firstNumber * secondNumber}`,
    `Cociente: ${isDivisionPossible ? firstNumber / secondNumber : divisionError}`,
    `Resto: ${isDivisionPossible ? firstNumber % secondNumber : divisionError}`,
    describeComparison(firstNumber, secondNumber),
    describeParity(firstNumber),
    describeParity(secondNumber),
  ].join("\n");
}

const firstNumber = readNumber("Introduce el primer número:");
const secondNumber = readNumber("Introduce el segundo número:");

if (firstNumber === null || secondNumber === null) {
  alert("Entrada no válida: debes introducir dos números.");
} else {
  alert(buildCalculationReport(firstNumber, secondNumber));
}
