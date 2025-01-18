import { Entity, Column, ManyToOne } from 'typeorm';
import { Product } from './product.entity';
import { CoreEntity } from './coreEntity.entity';

@Entity()
export class Question extends CoreEntity {
  @Column('text')
  content: string;

  @Column()
  customerName: string;

  @ManyToOne(() => Product, (product) => product.questions, { onDelete: 'CASCADE' })
  product: Product;

  @Column()
  answer: string;
}
