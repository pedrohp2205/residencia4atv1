import { beforeEach, describe, expect, it } from 'vitest'

import { InMemoryUsersRepository } from 'test/repositories/in-memory-users-repository'
import { makeUser } from 'test/factories/make-user'

import { FetchUsersUseCase } from './fetch-users'

let usersRepository: InMemoryUsersRepository
let sut: FetchUsersUseCase

describe('Listar usuários', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    sut = new FetchUsersUseCase(usersRepository)
  })

  it('deve listar os usuários paginados', async () => {
    for (let i = 1; i <= 12; i++) {
      usersRepository.items.push(makeUser({ email: `usuario${i}@exemplo.com` }))
    }

    const firstPage = await sut.execute({ page: 1, perPage: 10 })
    const secondPage = await sut.execute({ page: 2, perPage: 10 })

    expect(firstPage.users).toHaveLength(10)
    expect(firstPage.total).toBe(12)
    expect(secondPage.users).toHaveLength(2)
  })

  it('deve filtrar os usuários pela busca', async () => {
    usersRepository.items.push(makeUser({ name: 'Ana Beatriz Souza' }))
    usersRepository.items.push(
      makeUser({ name: 'Carlos Henrique Lima', email: 'carlos@exemplo.com' }),
    )

    const { users, total } = await sut.execute({
      page: 1,
      perPage: 10,
      query: 'carlos',
    })

    expect(total).toBe(1)
    expect(users[0].name).toBe('Carlos Henrique Lima')
  })
})
