import { Inject, Injectable } from '@nestjs/common';
import type { IBookRepository } from '../ports/book.repository.port';
import { UpdateBookDto } from '../dtos/update-book.dto';
import { BOOK_REPOSITORY_TOKEN } from '../ports/tokens';
import { Book } from '../../core/entities/book.entity';
import { BookNotFoundException } from '../../core/exceptions/book-not-found.exception';
import { UnauthorizedAccessException } from '../../core/exceptions/unauthorized-access.exception';

@Injectable()
export class UpdateBookUseCase {
  constructor(
    @Inject(BOOK_REPOSITORY_TOKEN)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(
    bookId: string,
    userId: string,
    dto: UpdateBookDto,
  ): Promise<Book> {
    const book = await this.bookRepository.findById(bookId);

    if (!book) {
      throw new BookNotFoundException(bookId);
    }

    if (book.userId !== userId) {
      throw new UnauthorizedAccessException();
    }

    const updatedBook = new Book(
      book.id,
      dto.title ?? book.title,
      dto.author ?? book.author,
      dto.isbn ?? book.isbn,
      book.userId,
      dto.status ?? book.status,
      book.createdAt,
      new Date(),
    );

    return await this.bookRepository.save(updatedBook);
  }
}
