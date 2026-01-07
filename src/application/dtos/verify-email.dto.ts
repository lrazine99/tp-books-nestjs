import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class VerifyEmailDto {
  @ApiProperty({
    description: 'Token de vérification reçu par email',
    example: 'abc123def456',
  })
  @IsString()
  @IsNotEmpty()
  token!: string;
}
