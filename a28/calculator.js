function Calculator() {
  this.methods = {
    "+": (leftOperand, rightOperand) => leftOperand + rightOperand,
    "-": (leftOperand, rightOperand) => leftOperand - rightOperand,
  }

  this.calculate = function (expression) {
    if (typeof expression !== "string") {
      return "Expresión no válida: debe ser un texto"
    }

    const parts = expression.trim().split(" ").filter((part) => part !== "")
    if (parts.length !== 3) {
      return "Expresión no válida: usa el formato NÚMERO operador NÚMERO"
    }

    const [leftText, operator, rightText] = parts
    const leftOperand = Number(leftText)
    const rightOperand = Number(rightText)

    if (!Number.isFinite(leftOperand) || !Number.isFinite(rightOperand)) {
      return "Expresión no válida: los operandos deben ser números"
    }
    if (!Object.hasOwn(this.methods, operator)) {
      return `Operador no soportado: ${operator}`
    }
    if (operator === "/" && rightOperand === 0) {
      return "Error: no se puede dividir entre cero"
    }

    return this.methods[operator](leftOperand, rightOperand)
  }

  this.addMethod = function (operator, operation) {
    const isValidOperator = typeof operator === "string" && operator !== "" && !operator.includes(" ")
    if (!isValidOperator || typeof operation !== "function") {
      console.log(`addMethod: no se puede añadir el operador ${JSON.stringify(operator)}`)
      return false
    }
    this.methods[operator] = operation
    return true
  }
}

const calculator = new Calculator();
calculator.addMethod("*", (leftOperand, rightOperand) => leftOperand * rightOperand)
calculator.addMethod("/", (leftOperand, rightOperand) => leftOperand / rightOperand)
calculator.addMethod("**", (leftOperand, rightOperand) => leftOperand ** rightOperand)

console.log(calculator.calculate("3 + 7"))
console.log(calculator.calculate("10 - 4"))
console.log(calculator.calculate("6 * 7"))
console.log(calculator.calculate("20 / 4"))
console.log(calculator.calculate("2 ** 10"))
console.log(calculator.calculate("-3 + 1.5"))
console.log(calculator.calculate("5 / 0"))

// Entradas erróneas:
console.log(calculator.calculate("3 +"))
console.log(calculator.calculate("dos + 2"))
console.log(calculator.calculate("4 % 2"))
console.log(calculator.calculate("3+7"))
