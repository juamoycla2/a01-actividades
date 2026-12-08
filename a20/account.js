function isValidAmount(amount) {
  return typeof amount === "number" && Number.isFinite(amount) && amount > 0
}

const bankAccount = {
  owner: "Marta",
  balance: 0,

  deposit(amount) {
    if (!isValidAmount(amount)) {
      console.log(`Ingreso rechazado: ${JSON.stringify(amount)} no es una cantidad válida.`)
      return false;
    }
    this.balance += amount
    console.log(`Ingreso de ${amount.toFixed(2)} €`)
    return true;
  },

  withdraw(amount) {
    if (!isValidAmount(amount)) {
      console.log(`Retirada rechazada: ${JSON.stringify(amount)} no es una cantidad válida.`)
      return false
    }
    if (amount > this.balance) {
      console.log(`Retirada rechazada: saldo insuficiente para retirar ${amount.toFixed(2)} €.`)
      return false
    }
    this.balance -= amount
    console.log(`Retirada de ${amount.toFixed(2)} €`)
    return true
  },

  showBalance() {
    console.log(`Saldo de ${this.owner}: ${this.balance.toFixed(2)} €`)
  },
}

bankAccount.deposit(100)
bankAccount.withdraw(30)
bankAccount.withdraw(200)
bankAccount.deposit(-50)
bankAccount.deposit("20")
bankAccount.deposit(25.5)
bankAccount.withdraw(95.5)
bankAccount.showBalance()
