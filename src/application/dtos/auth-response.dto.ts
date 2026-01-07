import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
  @ApiProperty({ description: 'Token JWT d\'accès', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  accessToken!: string;

  @ApiProperty({ description: 'ID de l\'utilisateur', example: '123e4567-e89b-12d3-a456-426614174000' })
  userId!: string;

  @ApiProperty({ description: 'Email de l\'utilisateur', example: 'user@example.com' })
  email!: string;

  @ApiProperty({ description: 'Rôle de l\'utilisateur', example: 'classic', enum: ['admin', 'classic'] })
  role!: string;
}
