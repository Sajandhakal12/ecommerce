import { Column, Entity, JoinTable, ManyToMany, ManyToOne } from 'typeorm';
import { ICategory } from '../interfaces';
import { Attribute } from './attribute.entity';
import { Brand } from './brand.entity';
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

  @ManyToMany(() => Attribute, (attribute) => attribute.categories)
  attributes: Attribute[];

  // ✅ Safe deletion of join table when product or menu is deleted
  @ManyToMany(() => Menu, (menu) => menu.collections, {
    onDelete: 'CASCADE',
  })
  menus: Menu[];

  // ✅ Safe deletion of category - handled on owning side
  @ManyToMany(() => Brand, (brand) => brand.categories, {
    onDelete: 'CASCADE', // Ensures product_category join rows are deleted
  })
  @JoinTable()
  brands: Brand[];
}
