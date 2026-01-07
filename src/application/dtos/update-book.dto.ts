import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { ReadingStatus } from '../../core/value-objects/reading-status';

export class UpdateBookDto {
  @ApiProperty({ description: 'Titre du livre', example: 'Le Seigneur des Anneaux', required: false })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({ description: 'Auteur du livre', example: 'J.R.R. Tolkien', required: false })
  @IsString()
  @IsOptional()
  author?: string;

  @ApiProperty({ description: 'ISBN du livre', example: '978-2-07-036822-8', required: false })
  @IsString()
  @IsOptional()
  isbn?: string;

  @ApiProperty({ description: 'Statut de lecture', enum: ReadingStatus, example: ReadingStatus.READ, required: false })
  @IsOptional()
  status?: ReadingStatus;
}
