import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ReadingStatus } from '../../core/value-objects/reading-status';

export class CreateBookDto {
  @ApiProperty({ description: 'Titre du livre', example: 'Le Seigneur des Anneaux' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ description: 'Auteur du livre', example: 'J.R.R. Tolkien' })
  @IsString()
  @IsNotEmpty()
  author!: string;

  @ApiProperty({ description: 'ISBN du livre (optionnel)', example: '978-2-07-036822-8', required: false })
  @IsString()
  @IsOptional()
  isbn?: string;

  @ApiProperty({ description: 'Statut de lecture', enum: ReadingStatus, example: ReadingStatus.WANT_TO_READ })
  @IsNotEmpty()
  status!: ReadingStatus;
}
