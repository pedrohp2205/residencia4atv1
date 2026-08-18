import { beforeEach, describe, expect, it } from 'vitest'

import { InMemoryUsersRepository } from 'test/repositories/in-memory-users-repository'
import { makeUser } from 'test/factories/make-user'

import { CreateUserUseCase } from './create-user'
import { InvalidCpfError } from './errors/invalid-cpf-error'
import { UserAlreadyExistsError } from './errors/user-already-exists-error'

let usersRepository: InMemoryUsersRepository
let sut: CreateUserUseCase

describe('Cadastrar usuário', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new CreateUserUseCase(usersRepository)
  })

  it('deve cadastrar um usuário', async () => {
    const { user } = await sut.execute({
      name: 'Carlos Henrique Lima',
      email: 'carlos@exemplo.com',
      cpf: '111.444.777-35',
      phone: '(81) 3322-4455',
      birthDate: new Date('1991-11-03'),
    })

    expect(usersRepository.items).toHaveLength(1)
    expect(user.name).toBe('Carlos Henrique Lima')
  })

  it('deve remover a formatação do cpf e do telefone', async () => {
    const { user } = await sut.execute({
      name: 'Carlos Henrique Lima',
      email: 'Carlos@Exemplo.com',
      cpf: '111.444.777-35',
      phone: '(81) 3322-4455',
      birthDate: new Date('1991-11-03'),
    })

    expect(user.cpf).toBe('11144477735')
    expect(user.phone).toBe('8133224455')
    expect(user.email).toBe('carlos@exemplo.com')
  })

  it('não deve cadastrar um usuário com cpf inválido', async () => {
    await expect(
      sut.execute({
        name: 'Carlos Henrique Lima',
        email: 'carlos@exemplo.com',
        cpf: '111.111.111-11',
        phone: '8133224455',
        birthDate: new Date('1991-11-03'),
      }),
    ).rejects.toBeInstanceOf(InvalidCpfError)
  })

  it('não deve cadastrar dois usuários com o mesmo e-mail', async () => {
    usersRepository.items.push(makeUser({ email: 'carlos@exemplo.com' }))

    await expect(
      sut.execute({
        name: 'Carlos Henrique Lima',
        email: 'carlos@exemplo.com',
        cpf: '111.444.777-35',
        phone: '8133224455',
        birthDate: new Date('1991-11-03'),
      }),
    ).rejects.toBeInstanceOf(UserAlreadyExistsError)
  })

  it('não deve cadastrar dois usuários com o mesmo cpf', async () => {
    usersRepository.items.push(makeUser({ cpf: '11144477735' }))

    await expect(
      sut.execute({
        name: 'Carlos Henrique Lima',
        email: 'outro@exemplo.com',
        cpf: '111.444.777-35',
        phone: '8133224455',
        birthDate: new Date('1991-11-03'),
      }),
    ).rejects.toBeInstanceOf(UserAlreadyExistsError)
  })
})
