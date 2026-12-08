const VALID_USER = "admin";
const VALID_PASSWORD = "1234";
const isBlocked = false;

function getLoginMessage(enteredUser, enteredPassword) {
  if (!enteredUser || !enteredPassword) {
    return "Debes introducir usuario y contraseña";
  }
  if (enteredUser !== VALID_USER) {
    return "Usuario incorrecto";
  }
  if (enteredPassword !== VALID_PASSWORD) {
    return "Contraseña incorrecta";
  }
  if (isBlocked) {
    return "Acceso denegado: cuenta bloqueada";
  }
  return "Acceso concedido";
}

const enteredUser = prompt("Usuario:")?.trim();
const enteredPassword = prompt("Contraseña:");

alert(getLoginMessage(enteredUser, enteredPassword));
