import { beforeEach, describe, expect, it } from 'vitest'

import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { InMemoryUsersRepository } from 'test/repositories/in-memory-users-repository'
import { makeUser } from 'test/factories/make-user'

import { EditUserUseCase } from './edit-user'
import { UserAlreadyExistsError } from './errors/user-already-exists-error'

let usersRepository: InMemoryUsersRepository
let sut: EditUserUseCase

describe('Atualizar usuário', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new EditUserUseCase(usersRepository)
  })

  it('deve atualizar os dados de um usuário', async () => {
    const newUser = makeUser()

    usersRepository.items.push(newUser)

    const { user } = await sut.execute({
      userId: newUser.id.toString(),
      name: 'Ana Beatriz Lima',
      email: 'ana.lima@exemplo.com',
      cpf: '529.982.247-25',
      phone: '81977776666',
      birthDate: new Date('1998-04-12'),
    })

    expect(user.name).toBe('Ana Beatriz Lima')
    expect(user.email).toBe('ana.lima@exemplo.com')
    expect(user.updatedAt).toBeInstanceOf(Date)
  })

  it('deve permitir manter o mesmo e-mail e cpf do próprio usuário', async () => {
    const newUser = makeUser()

    usersRepository.items.push(newUser)

    const { user } = await sut.execute({
      userId: newUser.id.toString(),
      name: 'Ana Beatriz Souza',
      email: 'ana.souza@exemplo.com',
      cpf: '52998224725',
      phone: '81988887777',
      birthDate: new Date('1998-04-12'),
    })

    expect(user.email).toBe('ana.souza@exemplo.com')
  })

  it('não deve usar o e-mail de outro usuário', async () => {
    const newUser = makeUser()
    const otherUser = makeUser({
      email: 'carlos@exemplo.com',
      cpf: '11144477735',
    })

    usersRepository.items.push(newUser, otherUser)

    await expect(
      sut.execute({
        userId: newUser.id.toString(),
        name: 'Ana Beatriz Souza',
        email: 'carlos@exemplo.com',
        cpf: '52998224725',
        phone: '81988887777',
        birthDate: new Date('1998-04-12'),
      }),
    ).rejects.toBeInstanceOf(UserAlreadyExistsError)
  })

  it('não deve atualizar um usuário inexistente', async () => {
    await expect(
      sut.execute({
        userId: 'id-inexistente',
        name: 'Ana Beatriz Souza',
        email: 'ana.souza@exemplo.com',
        cpf: '52998224725',
        phone: '81988887777',
        birthDate: new Date('1998-04-12'),
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
