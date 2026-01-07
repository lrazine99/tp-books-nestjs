import { Inject, Injectable } from '@nestjs/common';
import type { IUserRepository } from '../ports/user.repository.port';
import type { IEmailService } from '../ports/email.service.port';
import { LoginDto } from '../dtos/login.dto';
import { USER_REPOSITORY_TOKEN, EMAIL_SERVICE_TOKEN } from '../ports/tokens';
import { InvalidCredentialsException } from '../../core/exceptions/invalid-credentials.exception';
import { EmailNotVerifiedException } from '../../core/exceptions/email-not-verified.exception';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
    @Inject(EMAIL_SERVICE_TOKEN)
    private readonly emailService: IEmailService,
  ) {}

  async execute(dto: LoginDto): Promise<{ requiresTwoFactor: boolean; message: string }> {
    const user = await this.userRepository.findByEmail(dto.email);

    if (!user) {
      throw new InvalidCredentialsException();
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    if (!user.emailVerified) {
      throw new EmailNotVerifiedException();
    }

    const twoFactorCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

    const userWithCode = user.setTwoFactorCode(twoFactorCode, expiresAt);
    await this.userRepository.save(userWithCode);

    await this.emailService.sendTwoFactorCode(user.email, twoFactorCode);

    return {
      requiresTwoFactor: true,
      message: 'Two-factor code sent to your email',
    };
  }
}
