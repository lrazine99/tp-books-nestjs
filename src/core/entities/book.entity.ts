import { ReadingStatus } from '../value-objects/reading-status';

export class Book {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly author: string,
    public readonly isbn: string | null,
    public readonly userId: string,
    public readonly status: ReadingStatus,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(
    id: string,
    title: string,
    author: string,
    userId: string,
    status: ReadingStatus,
    isbn: string | null = null,
  ): Book {
    const now = new Date();
    return new Book(id, title, author, isbn, userId, status, now, now);
  }

  updateStatus(status: ReadingStatus): Book {
    return new Book(
      this.id,
      this.title,
      this.author,
      this.isbn,
      this.userId,
      status,
      this.createdAt,
      new Date(),
    );
  }
}
