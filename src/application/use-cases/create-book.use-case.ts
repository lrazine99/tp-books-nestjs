import { Inject, Injectable } from '@nestjs/common';
import type { IBookRepository } from '../ports/book.repository.port';
import { CreateBookDto } from '../dtos/create-book.dto';
import { BOOK_REPOSITORY_TOKEN } from '../ports/tokens';
import { Book } from '../../core/entities/book.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class CreateBookUseCase {
  constructor(
    @Inject(BOOK_REPOSITORY_TOKEN)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(userId: string, dto: CreateBookDto): Promise<Book> {
    const book = Book.create(
      randomUUID(),
      dto.title,
      dto.author,
      userId,
      dto.status,
      dto.isbn || null,
    );

    return await this.bookRepository.save(book);
  }
}
