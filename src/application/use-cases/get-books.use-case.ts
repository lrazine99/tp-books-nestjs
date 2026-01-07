import { Inject, Injectable } from '@nestjs/common';
import type { IBookRepository } from '../ports/book.repository.port';
import { BOOK_REPOSITORY_TOKEN } from '../ports/tokens';
import { Book } from '../../core/entities/book.entity';
import { UserRole } from '../../core/value-objects/user-role';

@Injectable()
export class GetBooksUseCase {
  constructor(
    @Inject(BOOK_REPOSITORY_TOKEN)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(userId: string, userRole: UserRole): Promise<Book[]> {
    if (userRole === UserRole.ADMIN) {
      return await this.bookRepository.findAll();
    }

    return await this.bookRepository.findByUserId(userId);
  }
}
