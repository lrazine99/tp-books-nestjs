import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { InvalidCredentialsException } from '../../core/exceptions/invalid-credentials.exception';
import { InvalidTwoFactorCodeException } from '../../core/exceptions/invalid-two-factor-code.exception';
import { EmailNotVerifiedException } from '../../core/exceptions/email-not-verified.exception';
import { UnauthorizedAccessException } from '../../core/exceptions/unauthorized-access.exception';
import { UserNotFoundException } from '../../core/exceptions/user-not-found.exception';
import { BookNotFoundException } from '../../core/exceptions/book-not-found.exception';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      response
        .status(exception.getStatus())
        .json(exception.getResponse());
      return;
    }

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof InvalidCredentialsException) {
      status = HttpStatus.UNAUTHORIZED;
      message = exception.message;
    } else if (exception instanceof InvalidTwoFactorCodeException) {
      status = HttpStatus.UNAUTHORIZED;
      message = exception.message;
    } else if (exception instanceof EmailNotVerifiedException) {
      status = HttpStatus.FORBIDDEN;
      message = exception.message;
    } else if (exception instanceof UnauthorizedAccessException) {
      status = HttpStatus.FORBIDDEN;
      message = exception.message;
    } else if (exception instanceof UserNotFoundException) {
      status = HttpStatus.NOT_FOUND;
      message = exception.message;
    } else if (exception instanceof BookNotFoundException) {
      status = HttpStatus.NOT_FOUND;
      message = exception.message;
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    response.status(status).json({
      statusCode: status,
      message,
      error: exception instanceof Error ? exception.name : 'Error',
    });
  }
}
