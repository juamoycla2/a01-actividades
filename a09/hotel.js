const ROOM_TYPES = {
  estandar: { label: "estándar", pricePerNight: 60 },
  superior: { label: "superior", pricePerNight: 90 },
};
const MINIMUM_AGE = 18;
const LONG_STAY_NIGHTS = 7;
const LONG_STAY_DISCOUNT_RATE = 0.1;
const DEFAULT_NAME = "Cliente";

function readInteger(message) {
  const rawInput = prompt(message);

  if (rawInput === null || rawInput.trim() === "") {
    return null;
  }

  const parsedNumber = Number(rawInput.trim());
  return Number.isInteger(parsedNumber) ? parsedNumber : null;
}

function normalizeRoomType(rawRoomType) {
  return (rawRoomType ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function formatEuros(amount) {
  return `${amount.toFixed(2)} €`;
}

function bookRoom() {
  const guestName = prompt("Nombre del cliente:")?.trim() || DEFAULT_NAME;
  const roomType = normalizeRoomType(prompt("Tipo de habitación (estándar o superior):"));

  if (!Object.hasOwn(ROOM_TYPES, roomType)) {
    return "Tipo de habitación no válido: elige estándar o superior.";
  }

  const guestAge = readInteger("Edad del cliente:");
  if (guestAge === null || guestAge < 0) {
    return "Edad no válida: introduce un número entero mayor o igual que 0.";
  }
  if (guestAge < MINIMUM_AGE) {
    return `Lo siento, ${guestName}: debes tener al menos ${MINIMUM_AGE} años para reservar.`;
  }

  const nights = readInteger("Número de noches:");
  if (nights === null || nights < 1) {
    return "Número de noches no válido: debe ser un entero mayor o igual que 1.";
  }

  const initialPrice = ROOM_TYPES[roomType].pricePerNight * nights;
  const discount = nights >= LONG_STAY_NIGHTS ? initialPrice * LONG_STAY_DISCOUNT_RATE : 0;
  const finalPrice = initialPrice - discount;

  return [
    `Reserva para ${guestName}`,
    `Habitación ${ROOM_TYPES[roomType].label}, ${nights} noche(s)`,
    `Precio inicial: ${formatEuros(initialPrice)}`,
    `Descuento: ${formatEuros(discount)}`,
    `Precio final: ${formatEuros(finalPrice)}`,
  ].join("\n");
}

alert(bookRoom());
