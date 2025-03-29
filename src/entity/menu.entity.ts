import { Entity, Column, ManyToOne, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { IMenu } from '../interfaces';
import { Product } from './product.entity';

@Entity('menu')
export class Menu extends CoreEntity implements IMenu {
  @Column()
  title: string;

  @Column()
  link: string;

  @ManyToOne(() => Menu, (menu) => menu.children, { nullable: true, onDelete: 'CASCADE' })
  parent: Menu | null;

  @OneToMany(() => Menu, (menu) => menu.parent)
  children: Menu[];

  @ManyToMany(() => Product, (product) => product.menus)
  @JoinTable()
  products: Product[];

  @Column({ default: 0 })
  order: number;

  @Column({ default: true })
  isPublished: boolean;
}
