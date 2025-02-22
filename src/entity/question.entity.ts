import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { Product } from './product.entity';
import { CoreEntity } from './coreEntity.entity';
import { User } from './user.entity';

@Entity('question')
export class Question extends CoreEntity {
  @Column('text')
  question: string;

  @ManyToOne(() => User, (user) => user.id, { onDelete: 'CASCADE' })
  customer: number;

  @ManyToOne(() => Product, (product) => product.questions, { onDelete: 'CASCADE' })
  product: number;

  @Column({ nullable: true })
  answer: string;
}
