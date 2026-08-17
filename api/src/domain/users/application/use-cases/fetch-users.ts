import { Injectable } from '@nestjs/common'

import { User } from '../../enterprise/entities/user'
import { UsersRepository } from '../repositories/users-repository'

interface FetchUsersUseCaseRequest {
  page: number
  perPage: number
  query?: string
}

interface FetchUsersUseCaseResponse {
  users: User[]
  total: number
}

@Injectable()
export class FetchUsersUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    page,
    perPage,
    query,
  }: FetchUsersUseCaseRequest): Promise<FetchUsersUseCaseResponse> {
    const { users, total } = await this.usersRepository.findMany({
      page,
      perPage,
      query: query?.trim(),
    })

    return { users, total }
  }
}
