import { ApiProperty } from '@nestjs/swagger';
import { Book } from '../../core/entities/book.entity';
import { ReadingStatus } from '../../core/value-objects/reading-status';

export class BookResponseDto {
  @ApiProperty({ description: 'ID du livre' })
  id!: string;

  @ApiProperty({ description: 'Titre du livre' })
  title!: string;

  @ApiProperty({ description: 'Auteur du livre' })
  author!: string;

  @ApiProperty({ description: 'ISBN du livre', nullable: true })
  isbn!: string | null;

  @ApiProperty({ description: 'ID du propriétaire' })
  userId!: string;

  @ApiProperty({ description: 'Statut de lecture', enum: ReadingStatus })
  status!: ReadingStatus;

  @ApiProperty({ description: 'Date de création' })
  createdAt!: Date;

  @ApiProperty({ description: 'Date de mise à jour' })
  updatedAt!: Date;

  static fromEntity(book: Book): BookResponseDto {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      userId: book.userId,
      status: book.status,
      createdAt: book.createdAt,
      updatedAt: book.updatedAt,
    };
  }
}
