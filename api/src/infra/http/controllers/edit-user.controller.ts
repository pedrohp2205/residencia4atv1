import { Body, Controller, Param, ParseUUIDPipe, Put } from '@nestjs/common'

import { EditUserUseCase } from '@/domain/users/application/use-cases/edit-user'

import { ZodValidationPipe } from '../pipes/zod-validation-pipe'
import { UserPresenter } from '../presenters/user-presenter'
import { UserBody, userBodySchema } from '../schemas/user-body-schema'

@Controller('/users')
export class EditUserController {
  constructor(private editUser: EditUserUseCase) {}

  @Put('/:id')
  async handle(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new ZodValidationPipe(userBodySchema)) body: UserBody,
  ) {
    const { user } = await this.editUser.execute({ userId: id, ...body })

    return { user: UserPresenter.toHTTP(user) }
  }
}
