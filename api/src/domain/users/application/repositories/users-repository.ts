import { User } from '../../enterprise/entities/user'

export interface FindManyParams {
  page: number
  perPage: number
  query?: string
}

export interface FindManyResult {
  users: User[]
  total: number
}

export abstract class UsersRepository {
  abstract create(user: User): Promise<void>
  abstract save(user: User): Promise<void>
  abstract delete(user: User): Promise<void>
  abstract findById(id: string): Promise<User | null>
  abstract findByEmail(email: string): Promise<User | null>
  abstract findByCpf(cpf: string): Promise<User | null>
  abstract findMany(params: FindManyParams): Promise<FindManyResult>
}
