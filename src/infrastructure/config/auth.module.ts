import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from '../controllers/auth.controller';
import { UserRepository } from '../repositories/user.repository';
import { EmailService } from '../services/email.service';
import { RegisterUseCase } from '../../application/use-cases/register.use-case';
import { VerifyEmailUseCase } from '../../application/use-cases/verify-email.use-case';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { Verify2FAUseCase } from '../../application/use-cases/verify-2fa.use-case';
import { JwtStrategy } from '../strategies/jwt.strategy';
import {
  USER_REPOSITORY_TOKEN,
  EMAIL_SERVICE_TOKEN,
} from '../../application/ports/tokens';
import { JwtService } from '@nestjs/jwt';
import { UserEntity } from '../persistence/entities/user.entity';
import { JwtServiceInterface } from '../types/jwt.types';
import { JwtPayload } from '../strategies/jwt.strategy';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([UserEntity]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'your-secret-key-change-in-production'),
        signOptions: { expiresIn: '24h' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
    {
      provide: USER_REPOSITORY_TOKEN,
      useClass: UserRepository,
    },
    {
      provide: EMAIL_SERVICE_TOKEN,
      useClass: EmailService,
    },
    {
      provide: 'JWT_SERVICE',
      useFactory: (jwtService: JwtService): JwtServiceInterface => ({
        sign: (payload: JwtPayload) => jwtService.sign(payload),
      }),
      inject: [JwtService],
    },
    {
      provide: RegisterUseCase,
      useFactory: (
        userRepository: UserRepository,
        emailService: EmailService,
      ) => {
        return new RegisterUseCase(userRepository, emailService);
      },
      inject: [USER_REPOSITORY_TOKEN, EMAIL_SERVICE_TOKEN],
    },
    {
      provide: VerifyEmailUseCase,
      useFactory: (userRepository: UserRepository) => {
        return new VerifyEmailUseCase(userRepository);
      },
      inject: [USER_REPOSITORY_TOKEN],
    },
    {
      provide: LoginUseCase,
      useFactory: (
        userRepository: UserRepository,
        emailService: EmailService,
      ) => {
        return new LoginUseCase(userRepository, emailService);
      },
      inject: [USER_REPOSITORY_TOKEN, EMAIL_SERVICE_TOKEN],
    },
    {
      provide: Verify2FAUseCase,
      useFactory: (
        userRepository: UserRepository,
        jwtService: JwtServiceInterface,
      ) => {
        return new Verify2FAUseCase(userRepository, jwtService);
      },
      inject: [USER_REPOSITORY_TOKEN, 'JWT_SERVICE'],
    },
    JwtStrategy,
  ],
  exports: [USER_REPOSITORY_TOKEN, JwtStrategy],
})
export class AuthModule {}
