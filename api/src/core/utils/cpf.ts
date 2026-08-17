export function onlyDigits(value: string) {
  return value.replace(/\D/g, '')
}

export function isValidCpf(value: string) {
  const cpf = onlyDigits(value)

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false
  }

  const digits = cpf.split('').map(Number)

  for (let position = 9; position < 11; position++) {
    let sum = 0

    for (let index = 0; index < position; index++) {
      sum += digits[index] * (position + 1 - index)
    }

    const checkDigit = ((sum * 10) % 11) % 10

    if (checkDigit !== digits[position]) {
      return false
    }
  }

  return true
}
