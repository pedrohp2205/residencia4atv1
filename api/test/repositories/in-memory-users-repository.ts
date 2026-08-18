import {
  FindManyParams,
  UsersRepository,
} from '@/domain/users/application/repositories/users-repository'
import { User } from '@/domain/users/enterprise/entities/user'

export class InMemoryUsersRepository implements UsersRepository {
  public items: User[] = []

  async create(user: User) {
    this.items.push(user)
  }

  async save(user: User) {
    const index = this.items.findIndex((item) => item.id.equals(user.id))

    this.items[index] = user
  }

  async delete(user: User) {
    const index = this.items.findIndex((item) => item.id.equals(user.id))

    this.items.splice(index, 1)
  }

  async findById(id: string) {
    return this.items.find((item) => item.id.toString() === id) ?? null
  }

  async findByEmail(email: string) {
    return this.items.find((item) => item.email === email) ?? null
  }

  async findByCpf(cpf: string) {
    return this.items.find((item) => item.cpf === cpf) ?? null
  }

  async findMany({ page, perPage, query }: FindManyParams) {
    const filtered = query
      ? this.items.filter((item) => {
          const search = query.toLowerCase()
          const digits = query.replace(/\D/g, '')

          return (
            item.name.toLowerCase().includes(search) ||
            item.email.toLowerCase().includes(search) ||
            (digits !== '' && item.cpf.includes(digits))
          )
        })
      : this.items

    const users = filtered
      .slice()
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice((page - 1) * perPage, page * perPage)

    return { users, total: filtered.length }
  }
}
