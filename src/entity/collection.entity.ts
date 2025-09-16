import { Column, Entity, Index, JoinTable, ManyToMany } from 'typeorm';
import { ICollection } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';
import { Menu } from './menu.entity';
import { Product } from './product.entity';

@Entity('collection')
export class Collection extends CoreEntity implements ICollection {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  subTitle: string;

  @Column({ type: 'integer', nullable: true })
  order: number;

  @Column({ type: 'text', nullable: true })
  image: string;

  @Column({ nullable: true })
  type: string;

  @ManyToMany(() => Product, (product) => product.collections, { cascade: true })
  @JoinTable()
  products: Product[];

  @Column({ default: true })
  isPublished: boolean;

  // ✅ Safe deletion of join table when product or menu is deleted
  @ManyToMany(() => Menu, (menu) => menu.collections, {
    onDelete: 'CASCADE',
  })
  @Index()
  menus: Menu[];
}
