import { Inject, Injectable } from '@nestjs/common';
import type { IBookRepository } from '../ports/book.repository.port';
import { BOOK_REPOSITORY_TOKEN } from '../ports/tokens';
import { Book } from '../../core/entities/book.entity';
import { BookNotFoundException } from '../../core/exceptions/book-not-found.exception';
import { UnauthorizedAccessException } from '../../core/exceptions/unauthorized-access.exception';
import { UserRole } from '../../core/value-objects/user-role';

@Injectable()
export class GetBookUseCase {
  constructor(
    @Inject(BOOK_REPOSITORY_TOKEN)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(bookId: string, userId: string, userRole: UserRole): Promise<Book> {
    const book = await this.bookRepository.findById(bookId);

    if (!book) {
      throw new BookNotFoundException(bookId);
    }

    if (userRole !== UserRole.ADMIN && book.userId !== userId) {
      throw new UnauthorizedAccessException();
    }

    return book;
  }
}
