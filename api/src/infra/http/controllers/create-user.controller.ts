import { Body, Controller, HttpCode, Post } from '@nestjs/common'

import { CreateUserUseCase } from '@/domain/users/application/use-cases/create-user'

import { ZodValidationPipe } from '../pipes/zod-validation-pipe'
import { UserPresenter } from '../presenters/user-presenter'
import { UserBody, userBodySchema } from '../schemas/user-body-schema'

@Controller('/users')
export class CreateUserController {
  constructor(private createUser: CreateUserUseCase) {}

  @Post()
  @HttpCode(201)
  async handle(@Body(new ZodValidationPipe(userBodySchema)) body: UserBody) {
    const { user } = await this.createUser.execute(body)

    return { user: UserPresenter.toHTTP(user) }
  }
}
