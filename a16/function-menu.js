function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

const multiply = (firstNumber, secondNumber) => firstNumber * secondNumber;

const divide = (dividend, divisor) => (divisor === 0 ? null : dividend / divisor);

function calculate(firstNumber, secondNumber, operation) {
  return operation(firstNumber, secondNumber);
}

const MENU_OPTIONS = {
  1: { label: "Sumar", operation: add },
  2: { label: "Restar", operation: subtract },
  3: { label: "Multiplicar", operation: multiply },
  4: { label: "Dividir", operation: divide },
};
const EXIT_OPTION = "0";

function readNumber(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim().replace(",", "."));
  return Number.isFinite(parsedNumber) ? parsedNumber : null;
}

function buildMenuText() {
  const optionLines = Object.entries(MENU_OPTIONS).map(([key, option]) => `${key}. ${option.label}`);
  return [...optionLines, `${EXIT_OPTION}. Salir`].join("\n");
}

function runMenu() {
  while (true) {
    const chosenOption = prompt(buildMenuText())?.trim();

    if (chosenOption === undefined || chosenOption === EXIT_OPTION) {
      alert("¡Hasta luego!");
      return;
    }

    if (!Object.hasOwn(MENU_OPTIONS, chosenOption)) {
      alert("Opción no válida.");
      continue;
    }

    const firstNumber = readNumber("Primer número:");
    const secondNumber = readNumber("Segundo número:");
    if (firstNumber === null || secondNumber === null) {
      alert("Debes introducir dos números válidos.");
      continue;
    }

    const result = calculate(firstNumber, secondNumber, MENU_OPTIONS[chosenOption].operation);
    alert(result === null ? "No se puede dividir entre cero." : `Resultado: ${result}`);
  }
}

// Pruebas
console.log(calculate(6, 3, add));
console.log(calculate(6, 3, subtract));
console.log(calculate(6, 3, multiply));
console.log(calculate(6, 3, divide));
console.log(calculate(6, 0, divide));
console.log(calculate(-2.5, 4, multiply));

runMenu();