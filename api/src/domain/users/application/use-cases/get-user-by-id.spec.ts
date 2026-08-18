import { beforeEach, describe, expect, it } from 'vitest'

import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { InMemoryUsersRepository } from 'test/repositories/in-memory-users-repository'
import { makeUser } from 'test/factories/make-user'

import { GetUserByIdUseCase } from './get-user-by-id'

let usersRepository: InMemoryUsersRepository
let sut: GetUserByIdUseCase

describe('Consultar usuário por id', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new GetUserByIdUseCase(usersRepository)
  })

  it('deve retornar um usuário pelo id', async () => {
    const newUser = makeUser()

    usersRepository.items.push(newUser)

    const { user } = await sut.execute({ userId: newUser.id.toString() })

    expect(user.id).toEqual(newUser.id)
  })

  it('não deve retornar um usuário inexistente', async () => {
    await expect(
      sut.execute({ userId: 'id-inexistente' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
