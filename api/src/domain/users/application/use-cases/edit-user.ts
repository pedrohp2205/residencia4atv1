import { Injectable } from '@nestjs/common'

import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { isValidCpf, onlyDigits } from '@/core/utils/cpf'

import { User } from '../../enterprise/entities/user'
import { UsersRepository } from '../repositories/users-repository'
import { InvalidCpfError } from './errors/invalid-cpf-error'
import { UserAlreadyExistsError } from './errors/user-already-exists-error'

interface EditUserUseCaseRequest {
  userId: string
  name: string
  email: string
  cpf: string
  phone: string
  birthDate: Date
}

interface EditUserUseCaseResponse {
  user: User
}

@Injectable()
export class EditUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    userId,
    name,
    email,
    cpf,
    phone,
    birthDate,
  }: EditUserUseCaseRequest): Promise<EditUserUseCaseResponse> {
    const user = await this.usersRepository.findById(userId)

    if (!user) {
      throw new ResourceNotFoundError('Usuário não encontrado.')
    }

    if (!isValidCpf(cpf)) {
      throw new InvalidCpfError()
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedCpf = onlyDigits(cpf)

    const userWithSameEmail =
      await this.usersRepository.findByEmail(normalizedEmail)

    if (userWithSameEmail && !userWithSameEmail.id.equals(user.id)) {
      throw new UserAlreadyExistsError('e-mail')
    }

    const userWithSameCpf = await this.usersRepository.findByCpf(normalizedCpf)

    if (userWithSameCpf && !userWithSameCpf.id.equals(user.id)) {
      throw new UserAlreadyExistsError('CPF')
    }

    user.name = name.trim()
    user.email = normalizedEmail
    user.cpf = normalizedCpf
    user.phone = onlyDigits(phone)
    user.birthDate = birthDate

    await this.usersRepository.save(user)

    return { user }
  }
}
