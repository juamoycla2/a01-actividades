const ADULT_AGE = 18;
const DEFAULT_NAME = "Anónimo";

function parseAge(rawAge) {
  if (rawAge === null || rawAge.trim() === "") {
    return null;
  }
  const age = Number(rawAge.trim());
  return Number.isFinite(age) && age >= 0 ? age : null;
}

function getAccessMessage(userName, age) {
  if (age === null) {
    return "Edad no válida: introduce un número mayor o igual que 0.";
  }
  if (age >= ADULT_AGE) {
    return `Bienvenido/a, ${userName}. Puedes acceder.`;
  }
  return `Lo siento, ${userName}. Debes tener al menos ${ADULT_AGE} años.`;
}

const rawName = prompt("¿Cómo te llamas?");
const rawAge = prompt("¿Cuántos años tienes?");

console.log("Antes de convertir:", typeof rawName, typeof rawAge);

const userName = rawName?.trim() || DEFAULT_NAME;
const age = parseAge(rawAge);

console.log("Después de convertir:", typeof userName, typeof age);

console.log("'' || 'Anónimo' ->", "" || DEFAULT_NAME);
console.log("'' ?? 'Anónimo' ->", "" ?? DEFAULT_NAME);
console.log("null ?? 'Anónimo' ->", null ?? DEFAULT_NAME);

alert(getAccessMessage(userName, age));