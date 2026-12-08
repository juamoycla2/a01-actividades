const STOP_WORD = "STOP";

function readNumbers() {
  let total = 0;
  let count = 0;

  while (true) {
    const rawInput = prompt(`Introduce un número (vacío, Cancelar o ${STOP_WORD} para terminar):`);

    if (rawInput === null) {
      break;
    }

    const trimmedInput = rawInput.trim();
    if (trimmedInput === "" || trimmedInput.toUpperCase() === STOP_WORD) {
      break;
    }

    const parsedNumber = Number(trimmedInput.replace(",", "."));
    if (!Number.isFinite(parsedNumber)) {
      alert(`"${trimmedInput}" no es un número. Prueba otra vez.`);
      continue;
    }

    total += parsedNumber;
    count++;
  }

  return { total, count };
}

const { total, count } = readNumbers();
alert(`Has introducido ${count} número(s). Suma: ${total}`);
