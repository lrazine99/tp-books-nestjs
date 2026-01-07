import { Inject, Injectable } from '@nestjs/common';
import type { IBookRepository } from '../ports/book.repository.port';
import { BOOK_REPOSITORY_TOKEN } from '../ports/tokens';
import { BookNotFoundException } from '../../core/exceptions/book-not-found.exception';
import { UnauthorizedAccessException } from '../../core/exceptions/unauthorized-access.exception';

@Injectable()
export class DeleteBookUseCase {
  constructor(
    @Inject(BOOK_REPOSITORY_TOKEN)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(bookId: string, userId: string): Promise<void> {
    const book = await this.bookRepository.findById(bookId);

    if (!book) {
      throw new BookNotFoundException(bookId);
    }

    if (book.userId !== userId) {
      throw new UnauthorizedAccessException();
    }

    await this.bookRepository.delete(bookId);
  }
}
