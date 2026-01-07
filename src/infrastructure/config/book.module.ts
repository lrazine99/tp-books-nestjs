import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookController } from '../controllers/book.controller';
import { BookRepository } from '../repositories/book.repository';
import { CreateBookUseCase } from '../../application/use-cases/create-book.use-case';
import { GetBooksUseCase } from '../../application/use-cases/get-books.use-case';
import { GetBookUseCase } from '../../application/use-cases/get-book.use-case';
import { UpdateBookUseCase } from '../../application/use-cases/update-book.use-case';
import { DeleteBookUseCase } from '../../application/use-cases/delete-book.use-case';
import { BOOK_REPOSITORY_TOKEN } from '../../application/ports/tokens';
import { BookEntity } from '../persistence/entities/book.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BookEntity])],
  controllers: [BookController],
  providers: [
    {
      provide: BOOK_REPOSITORY_TOKEN,
      useClass: BookRepository,
    },
    {
      provide: CreateBookUseCase,
      useFactory: (bookRepository: BookRepository) => {
        return new CreateBookUseCase(bookRepository);
      },
      inject: [BOOK_REPOSITORY_TOKEN],
    },
    {
      provide: GetBooksUseCase,
      useFactory: (bookRepository: BookRepository) => {
        return new GetBooksUseCase(bookRepository);
      },
      inject: [BOOK_REPOSITORY_TOKEN],
    },
    {
      provide: GetBookUseCase,
      useFactory: (bookRepository: BookRepository) => {
        return new GetBookUseCase(bookRepository);
      },
      inject: [BOOK_REPOSITORY_TOKEN],
    },
    {
      provide: UpdateBookUseCase,
      useFactory: (bookRepository: BookRepository) => {
        return new UpdateBookUseCase(bookRepository);
      },
      inject: [BOOK_REPOSITORY_TOKEN],
    },
    {
      provide: DeleteBookUseCase,
      useFactory: (bookRepository: BookRepository) => {
        return new DeleteBookUseCase(bookRepository);
      },
      inject: [BOOK_REPOSITORY_TOKEN],
    },
  ],
})
export class BookModule {}
