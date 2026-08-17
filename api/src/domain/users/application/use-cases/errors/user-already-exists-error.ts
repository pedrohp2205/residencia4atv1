export class UserAlreadyExistsError extends Error {
  constructor(field: 'e-mail' | 'CPF') {
    super(`Já existe um usuário cadastrado com este ${field}.`)
  }
}
