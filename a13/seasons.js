function getSeason(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return "Invierno";
    case 3:
    case 4:
    case 5:
      return "Primavera";
    case 6:
    case 7:
    case 8:
      return "Verano";
    case 9:
    case 10:
    case 11:
      return "Otoño";
    default:
      return "Mes no válido";
  }
}

const testMonths = [1, 4, 7, 10, 12, 0, 13, 2.5, "5"];

for (const month of testMonths) {
  console.log(`getSeason(${JSON.stringify(month)}) -> ${getSeason(month)}`);
}

const rawMonth = prompt("Introduce un mes (1-12):");
const monthNumber = rawMonth === null || rawMonth.trim() === "" ? NaN : Number(rawMonth.trim());
alert(getSeason(monthNumber));
