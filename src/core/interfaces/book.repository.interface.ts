import { Book } from '../entities/book.entity';

export interface IBookRepository {
  save(book: Book): Promise<Book>;
  findById(id: string): Promise<Book | null>;
  findByUserId(userId: string): Promise<Book[]>;
  findAll(): Promise<Book[]>;
  delete(id: string): Promise<void>;
}
