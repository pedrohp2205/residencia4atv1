import { Module } from '@nestjs/common'

import { CreateUserUseCase } from '@/domain/users/application/use-cases/create-user'
import { DeleteUserUseCase } from '@/domain/users/application/use-cases/delete-user'
import { EditUserUseCase } from '@/domain/users/application/use-cases/edit-user'
import { FetchUsersUseCase } from '@/domain/users/application/use-cases/fetch-users'
import { GetUserByIdUseCase } from '@/domain/users/application/use-cases/get-user-by-id'

import { DatabaseModule } from '../database/database.module'
import { CreateUserController } from './controllers/create-user.controller'
import { DeleteUserController } from './controllers/delete-user.controller'
import { EditUserController } from './controllers/edit-user.controller'
import { FetchUsersController } from './controllers/fetch-users.controller'
import { GetUserByIdController } from './controllers/get-user-by-id.controller'

@Module({
  imports: [DatabaseModule],
  controllers: [
    CreateUserController,
    FetchUsersController,
    GetUserByIdController,
    EditUserController,
    DeleteUserController,
  ],
  providers: [
    CreateUserUseCase,
    FetchUsersUseCase,
    GetUserByIdUseCase,
    EditUserUseCase,
    DeleteUserUseCase,
  ],
})
export class HttpModule {}
