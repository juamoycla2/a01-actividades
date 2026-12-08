function readNumber(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim().replace(",", "."));
  return Number.isFinite(parsedNumber) ? parsedNumber : null;
}

function getSignWithIfElse(number) {
  if (number > 0) {
    return 1;
  } else if (number < 0) {
    return -1;
  } else {
    return 0;
  }
}

function getSignWithTernary(number) {
  return number > 0 ? 1 : number < 0 ? -1 : 0;
}

const enteredNumber = readNumber("Introduce un número:");

if (enteredNumber === null) {
  alert("Entrada no válida: debes introducir un número.");
} else {
  alert(`Con if/else: ${getSignWithIfElse(enteredNumber)}`);
  alert(`Con ternario: ${getSignWithTernary(enteredNumber)}`);
}
