import { Book } from '../../../core/entities/book.entity';
import { BookEntity } from '../entities/book.entity';

export class BookMapper {
  static toDomain(entity: BookEntity): Book {
    return new Book(
      entity.id,
      entity.title,
      entity.author,
      entity.isbn,
      entity.userId,
      entity.status,
      entity.createdAt,
      entity.updatedAt,
    );
  }

  static toPersistence(book: Book): BookEntity {
    const entity = new BookEntity();
    entity.id = book.id;
    entity.title = book.title;
    entity.author = book.author;
    entity.isbn = book.isbn;
    entity.userId = book.userId;
    entity.status = book.status;
    entity.createdAt = book.createdAt;
    entity.updatedAt = book.updatedAt;
    return entity;
  }
}
