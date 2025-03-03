import { Column, Entity, JoinTable, ManyToMany } from 'typeorm';
import { Product } from './product.entity';
import { CoreEntity } from './coreEntity.entity';
import { ICollection } from '../interfaces';

@Entity('collection')
export class Collection extends CoreEntity implements ICollection {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'integer' })
  order: number;

  @Column({ type: 'text', nullable: true })
  image: string;

  @ManyToMany(() => Product, (product) => product.collections, { cascade: true })
  @JoinTable()
  products: Product[];

  @Column({ default: true })
  isPublished: boolean;
}
