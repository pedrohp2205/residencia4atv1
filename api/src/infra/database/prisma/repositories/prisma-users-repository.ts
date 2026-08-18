import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'

import {
  FindManyParams,
  UsersRepository,
} from '@/domain/users/application/repositories/users-repository'
import { User } from '@/domain/users/enterprise/entities/user'

import { PrismaUserMapper } from '../mappers/prisma-user-mapper'
import { PrismaService } from '../prisma.service'

@Injectable()
export class PrismaUsersRepository implements UsersRepository {
  constructor(private prisma: PrismaService) {}

  async create(user: User) {
    await this.prisma.user.create({
      data: PrismaUserMapper.toPrisma(user),
    })
  }

  async save(user: User) {
    const data = PrismaUserMapper.toPrisma(user)

    await this.prisma.user.update({
      where: { id: data.id },
      data,
    })
  }

  async delete(user: User) {
    await this.prisma.user.delete({
      where: { id: user.id.toString() },
    })
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } })

    return user ? PrismaUserMapper.toDomain(user) : null
  }

  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } })

    return user ? PrismaUserMapper.toDomain(user) : null
  }

  async findByCpf(cpf: string) {
    const user = await this.prisma.user.findUnique({ where: { cpf } })

    return user ? PrismaUserMapper.toDomain(user) : null
  }

  async findMany({ page, perPage, query }: FindManyParams) {
    const where: Prisma.UserWhereInput = {}

    if (query) {
      const digits = query.replace(/\D/g, '')

      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
      ]

      if (digits) {
        where.OR.push({ cpf: { contains: digits } })
      }
    }

    const [users, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * perPage,
        take: perPage,
      }),
      this.prisma.user.count({ where }),
    ])

    return {
      users: users.map(PrismaUserMapper.toDomain),
      total,
    }
  }
}
