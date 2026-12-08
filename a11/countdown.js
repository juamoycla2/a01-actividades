const LAUNCH_MESSAGE = "¡Despegue!";

function readPositiveInteger(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim());
  return Number.isInteger(parsedNumber) && parsedNumber > 0 ? parsedNumber : null;
}

function countdownWithWhile(startNumber) {
  let currentNumber = startNumber;
  while (currentNumber >= 0) {
    console.log(currentNumber);
    currentNumber--;
  }
  console.log(LAUNCH_MESSAGE);
}

function countdownWithFor(startNumber) {
  for (let currentNumber = startNumber; currentNumber >= 0; currentNumber--) {
    console.log(currentNumber);
  }
  console.log(LAUNCH_MESSAGE);
}

const startNumber = readPositiveInteger("Introduce un número entero positivo:");

if (startNumber === null) {
  alert("Entrada no válida: introduce un número entero mayor que 0.");
} else {
  console.log("Versión con while:");
  countdownWithWhile(startNumber);
  console.log("Versión con for:");
  countdownWithFor(startNumber);
}
