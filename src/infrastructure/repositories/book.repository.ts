import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../../core/entities/book.entity';
import type { IBookRepository } from '../../core/interfaces/book.repository.interface';
import { BookEntity } from '../persistence/entities/book.entity';
import { BookMapper } from '../persistence/mappers/book.mapper';

@Injectable()
export class BookRepository implements IBookRepository {
  constructor(
    @InjectRepository(BookEntity)
    private readonly repository: Repository<BookEntity>,
  ) {}

  async save(book: Book): Promise<Book> {
    const entity = BookMapper.toPersistence(book);
    const savedEntity = await this.repository.save(entity);
    return BookMapper.toDomain(savedEntity);
  }

  async findById(id: string): Promise<Book | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? BookMapper.toDomain(entity) : null;
  }

  async findByUserId(userId: string): Promise<Book[]> {
    const entities = await this.repository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => BookMapper.toDomain(entity));
  }

  async findAll(): Promise<Book[]> {
    const entities = await this.repository.find({
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => BookMapper.toDomain(entity));
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
