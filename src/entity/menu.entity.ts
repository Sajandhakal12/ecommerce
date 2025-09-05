import { Entity, Column, ManyToOne, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { IMenu } from '../interfaces';
import { Product } from './product.entity';
import { Collection } from './collection.entity';
import { Category } from './category.entity';

@Entity('menu')
export class Menu extends CoreEntity implements IMenu {
  @Column()
  title: string;

  @Column({ nullable: true })
  link: string;

  @ManyToOne(() => Menu, (menu) => menu.children, { nullable: true, onDelete: 'CASCADE' })
  parent: Menu | null;

  @OneToMany(() => Menu, (menu) => menu.parent)
  children: Menu[];

  @Column({ nullable: true })
  type: string;

  @ManyToMany(() => Collection, (collection) => collection.menus)
  @JoinTable()
  collections: Collection[];

  @ManyToMany(() => Product, (product) => product.menus)
  @JoinTable()
  products: Product[];

  @ManyToMany(() => Category, (category) => category.menus)
  @JoinTable()
  categories: Category[];

  @Column({ default: 0 })
  order: number;

  @Column({ default: true })
  isPublished: boolean;
}
