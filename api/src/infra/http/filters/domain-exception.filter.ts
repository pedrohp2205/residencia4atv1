import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common'

import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import { InvalidCpfError } from '@/domain/users/application/use-cases/errors/invalid-cpf-error'
import { UserAlreadyExistsError } from '@/domain/users/application/use-cases/errors/user-already-exists-error'

@Catch(ResourceNotFoundError, UserAlreadyExistsError, InvalidCpfError)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: Error, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse()

    let statusCode = HttpStatus.BAD_REQUEST

    if (exception instanceof ResourceNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND
    }

    if (exception instanceof UserAlreadyExistsError) {
      statusCode = HttpStatus.CONFLICT
    }

    return response.status(statusCode).json({
      statusCode,
      message: exception.message,
    })
  }
}
