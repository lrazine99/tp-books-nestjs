import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { RegisterUseCase } from '../../application/use-cases/register.use-case';
import { VerifyEmailUseCase } from '../../application/use-cases/verify-email.use-case';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { Verify2FAUseCase } from '../../application/use-cases/verify-2fa.use-case';
import { RegisterDto } from '../../application/dtos/register.dto';
import { VerifyEmailDto } from '../../application/dtos/verify-email.dto';
import { LoginDto } from '../../application/dtos/login.dto';
import { Verify2FADto } from '../../application/dtos/verify-2fa.dto';
import { AuthResponseDto } from '../../application/dtos/auth-response.dto';
import { PublicEndpoint } from '../decorators/public-endpoint.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly verifyEmailUseCase: VerifyEmailUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly verify2FAUseCase: Verify2FAUseCase,
  ) {}

  @Post('register')
  @PublicEndpoint()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Inscription d\'un nouvel utilisateur' })
  @ApiResponse({
    status: 201,
    description: 'Inscription réussie. Vérifiez votre email.',
  })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  async register(@Body() registerDto: RegisterDto) {
    return await this.registerUseCase.execute(registerDto);
  }

  @Get('verify-email')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Vérifier l\'email avec le token reçu (via lien email)' })
  @ApiQuery({
    name: 'token',
    description: 'Token de vérification reçu par email',
    type: String,
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Email vérifié avec succès',
  })
  @ApiResponse({ status: 400, description: 'Token invalide' })
  async verifyEmailGet(@Query('token') token: string) {
    return await this.verifyEmailUseCase.execute({ token });
  }

  @Post('verify-email')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Vérifier l\'email avec le token reçu (via API)' })
  @ApiResponse({
    status: 200,
    description: 'Email vérifié avec succès',
  })
  @ApiResponse({ status: 400, description: 'Token invalide' })
  async verifyEmail(@Body() verifyEmailDto: VerifyEmailDto) {
    return await this.verifyEmailUseCase.execute(verifyEmailDto);
  }

  @Post('login')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Connexion (envoie un code 2FA par email)' })
  @ApiResponse({
    status: 200,
    description: 'Code 2FA envoyé par email',
  })
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  async login(@Body() loginDto: LoginDto) {
    return await this.loginUseCase.execute(loginDto);
  }

  @Post('verify-2fa')
  @PublicEndpoint()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Vérifier le code 2FA et obtenir le token JWT' })
  @ApiResponse({
    status: 200,
    description: 'Authentification réussie',
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Code 2FA invalide ou expiré' })
  async verify2FA(@Body() verify2FADto: Verify2FADto) {
    return await this.verify2FAUseCase.execute(
      verify2FADto.email,
      verify2FADto,
    );
  }
}
