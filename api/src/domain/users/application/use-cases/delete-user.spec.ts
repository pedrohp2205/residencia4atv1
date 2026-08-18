import { beforeEach, describe, expect, it } from 'vitest'

import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { InMemoryUsersRepository } from 'test/repositories/in-memory-users-repository'
import { makeUser } from 'test/factories/make-user'

import { DeleteUserUseCase } from './delete-user'

let usersRepository: InMemoryUsersRepository
let sut: DeleteUserUseCase

describe('Excluir usuário', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new DeleteUserUseCase(usersRepository)
  })

  it('deve excluir um usuário', async () => {
    const newUser = makeUser()

    usersRepository.items.push(newUser)

    await sut.execute({ userId: newUser.id.toString() })

    expect(usersRepository.items).toHaveLength(0)
  })

  it('não deve excluir um usuário inexistente', async () => {
    await expect(
      sut.execute({ userId: 'id-inexistente' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
