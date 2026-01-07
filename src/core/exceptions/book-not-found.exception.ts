export class BookNotFoundException extends Error {
  constructor(public readonly bookId: string) {
    super(`Book with id ${bookId} not found`);
    this.name = 'BookNotFoundException';
  }
}
