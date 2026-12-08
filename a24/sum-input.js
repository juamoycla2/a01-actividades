function sumInput() {
  const numbers = []

  while (true) {
    const rawInput = prompt("Introduce un número (vacío o Cancelar para terminar):")

    if (rawInput === null || rawInput.trim() === "") {
      break
    }

    const parsedNumber = Number(rawInput.trim().replace(",", "."))
    if (!Number.isFinite(parsedNumber)) {
      alert(`"${rawInput.trim()}" no es un número. Prueba otra vez.`)
      continue
    }

    numbers.push(parsedNumber)
  }

  let total = 0
  for (const number of numbers) {
    total += number
  }

  const average = numbers.length > 0 ? total / numbers.length : null

  console.log("Números:", numbers)
  console.log(`Cantidad: ${numbers.length}`)
  console.log(`Suma: ${total}`)
  console.log(`Media: ${average === null ? "sin datos (no se divide entre cero)" : average}`)

  return total
}

sumInput()
