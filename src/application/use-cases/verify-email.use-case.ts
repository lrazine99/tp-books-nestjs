import { Inject, Injectable } from '@nestjs/common';
import type { IUserRepository } from '../ports/user.repository.port';
import { VerifyEmailDto } from '../dtos/verify-email.dto';
import { USER_REPOSITORY_TOKEN } from '../ports/tokens';

@Injectable()
export class VerifyEmailUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(dto: VerifyEmailDto): Promise<{ message: string }> {
    const user = await this.userRepository.findByEmailVerificationToken(
      dto.token,
    );

    if (!user) {
      throw new Error('Invalid verification token');
    }

    if (user.emailVerified) {
      throw new Error('Email already verified');
    }

    const verifiedUser = user.verifyEmail();
    await this.userRepository.save(verifiedUser);

    return { message: 'Email verified successfully' };
  }
}
