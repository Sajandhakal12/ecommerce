import { Column, Entity, Index, ManyToMany, ManyToOne } from 'typeorm';
import { ICategory } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';
import { Menu } from './menu.entity';
import { Product } from './product.entity';

@Entity('category')
export class Category extends CoreEntity implements ICategory {
  @Column()
  name: string;

  @Column({ nullable: true })
  image: string;

  @Column({ nullable: true })
  details: string;

  @Column({ nullable: true })
  slug: string;

  @Column({ nullable: true })
  iconName: string;

  @Column({ nullable: true })
  type: string;

  @ManyToOne(() => Category, (category) => category, { nullable: true, onDelete: 'SET NULL' })
  parentCategory: Category;

  @Column({ type: 'boolean', default: false })
  isPublished: boolean;

  @ManyToMany(() => Product, (product) => product.category)
  products: Product[];

  // ✅ Safe deletion of join table when product or menu is deleted
  @ManyToMany(() => Menu, (menu) => menu.collections, {
    onDelete: 'CASCADE',
  })
  @Index()
  menus: Menu[];
}
