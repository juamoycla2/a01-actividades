function isPrime(number) {
  if (!Number.isInteger(number) || number < 2) {
    return false;
  }

  for (let divisor = 2; divisor * divisor <= number; divisor++) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
}

function showPrimes(limit) {
  if (!Number.isInteger(limit) || limit < 2) {
    console.log(`Límite no válido (${JSON.stringify(limit)}): debe ser un entero mayor o igual que 2.`);
    return;
  }

  const primeNumbers = [];
  for (let candidate = 2; candidate <= limit; candidate++) {
    if (isPrime(candidate)) {
      primeNumbers.push(candidate);
    }
  }

  console.log(`Primos hasta ${limit}: ${primeNumbers.join(", ")}`);
}

showPrimes(30);
showPrimes(2);
showPrimes(1);
showPrimes(-5);
showPrimes(10.5);
showPrimes("20");
