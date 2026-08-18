import { Controller, Get, Query } from '@nestjs/common'
import { z } from 'zod'

import { FetchUsersUseCase } from '@/domain/users/application/use-cases/fetch-users'

import { ZodValidationPipe } from '../pipes/zod-validation-pipe'
import { UserPresenter } from '../presenters/user-presenter'

const queryParamsSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  perPage: z.coerce.number().int().positive().max(100).default(10),
  q: z.string().optional(),
})

type QueryParams = z.infer<typeof queryParamsSchema>

@Controller('/users')
export class FetchUsersController {
  constructor(private fetchUsers: FetchUsersUseCase) {}

  @Get()
  async handle(
    @Query(new ZodValidationPipe(queryParamsSchema)) params: QueryParams,
  ) {
    const { page, perPage, q } = params

    const { users, total } = await this.fetchUsers.execute({
      page,
      perPage,
      query: q,
    })

    return {
      users: users.map(UserPresenter.toHTTP),
      total,
      page,
      perPage,
    }
  }
}
