import {
  Controller,
  Delete,
  HttpCode,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common'

import { DeleteUserUseCase } from '@/domain/users/application/use-cases/delete-user'

@Controller('/users')
export class DeleteUserController {
  constructor(private deleteUser: DeleteUserUseCase) {}

  @Delete('/:id')
  @HttpCode(204)
  async handle(@Param('id', ParseUUIDPipe) id: string) {
    await this.deleteUser.execute({ userId: id })
  }
}
