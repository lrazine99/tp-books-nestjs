import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ReadingStatus } from '../../../core/value-objects/reading-status';

@Entity('books')
export class BookEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column()
  author!: string;

  @Column({ type: 'varchar', nullable: true })
  isbn!: string | null;

  @Column('uuid')
  userId!: string;

  @Column({
    type: 'enum',
    enum: ReadingStatus,
  })
  status!: ReadingStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
