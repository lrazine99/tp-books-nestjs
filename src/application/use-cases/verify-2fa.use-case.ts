import { Inject, Injectable } from '@nestjs/common';
import type { IUserRepository } from '../ports/user.repository.port';
import { Verify2FADto } from '../dtos/verify-2fa.dto';
import { USER_REPOSITORY_TOKEN } from '../ports/tokens';
import { InvalidCredentialsException } from '../../core/exceptions/invalid-credentials.exception';
import { InvalidTwoFactorCodeException } from '../../core/exceptions/invalid-two-factor-code.exception';
import type { JwtServiceInterface } from '../../infrastructure/types/jwt.types';
import type { JwtPayload } from '../../infrastructure/strategies/jwt.strategy';

@Injectable()
export class Verify2FAUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
    @Inject('JWT_SERVICE')
    private readonly jwtService: JwtServiceInterface,
  ) {}

  async execute(
    email: string,
    dto: Verify2FADto,
  ): Promise<{ accessToken: string; userId: string; email: string; role: string }> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (
      !user.twoFactorCode ||
      user.twoFactorCode !== dto.code ||
      !user.twoFactorCodeExpiresAt ||
      user.twoFactorCodeExpiresAt < new Date()
    ) {
      throw new InvalidTwoFactorCodeException();
    }

    const userWithoutCode = user.clearTwoFactorCode();
    await this.userRepository.save(userWithoutCode);

    const roleString = String(user.role);
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: roleString,
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      userId: user.id,
      email: user.email,
      role: roleString,
    };
  }
}
