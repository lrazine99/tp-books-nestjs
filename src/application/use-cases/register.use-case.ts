import { Inject, Injectable } from '@nestjs/common';
import { User } from '../../core/entities/user.entity';
import type { IUserRepository } from '../ports/user.repository.port';
import type { IEmailService } from '../ports/email.service.port';
import { RegisterDto } from '../dtos/register.dto';
import { USER_REPOSITORY_TOKEN, EMAIL_SERVICE_TOKEN } from '../ports/tokens';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class RegisterUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private readonly userRepository: IUserRepository,
    @Inject(EMAIL_SERVICE_TOKEN)
    private readonly emailService: IEmailService,
  ) {}

  async execute(dto: RegisterDto): Promise<{ message: string; userId: string }> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const emailVerificationToken = randomUUID();

    const user = User.create(
      randomUUID(),
      dto.email,
      passwordHash,
      dto.name,
      emailVerificationToken,
    );

    const savedUser = await this.userRepository.save(user);

    await this.emailService.sendVerificationEmail(
      savedUser.email,
      emailVerificationToken,
    );

    return {
      message: 'Registration successful. Please check your email to verify your account.',
      userId: savedUser.id,
    };
  }
}
