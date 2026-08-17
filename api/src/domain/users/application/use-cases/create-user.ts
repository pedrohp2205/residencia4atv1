import { Injectable } from '@nestjs/common'

import { isValidCpf, onlyDigits } from '@/core/utils/cpf'

import { User } from '../../enterprise/entities/user'
import { UsersRepository } from '../repositories/users-repository'
import { InvalidCpfError } from './errors/invalid-cpf-error'
import { UserAlreadyExistsError } from './errors/user-already-exists-error'

interface CreateUserUseCaseRequest {
  name: string
  email: string
  cpf: string
  phone: string
  birthDate: Date
}

interface CreateUserUseCaseResponse {
  user: User
}

@Injectable()
export class CreateUserUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({
    name,
    email,
    cpf,
    phone,
    birthDate,
  }: CreateUserUseCaseRequest): Promise<CreateUserUseCaseResponse> {
    if (!isValidCpf(cpf)) {
      throw new InvalidCpfError()
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedCpf = onlyDigits(cpf)

    const userWithSameEmail =
      await this.usersRepository.findByEmail(normalizedEmail)

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError('e-mail')
    }

    const userWithSameCpf = await this.usersRepository.findByCpf(normalizedCpf)

    if (userWithSameCpf) {
      throw new UserAlreadyExistsError('CPF')
    }

    const user = User.create({
      name: name.trim(),
      email: normalizedEmail,
      cpf: normalizedCpf,
      phone: onlyDigits(phone),
      birthDate,
    })

    await this.usersRepository.create(user)

    return { user }
  }
}
