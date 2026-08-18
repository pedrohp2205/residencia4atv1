import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common'

import { GetUserByIdUseCase } from '@/domain/users/application/use-cases/get-user-by-id'

import { UserPresenter } from '../presenters/user-presenter'

@Controller('/users')
export class GetUserByIdController {
  constructor(private getUserById: GetUserByIdUseCase) {}

  @Get('/:id')
  async handle(@Param('id', ParseUUIDPipe) id: string) {
    const { user } = await this.getUserById.execute({ userId: id })

    return { user: UserPresenter.toHTTP(user) }
  }
}
