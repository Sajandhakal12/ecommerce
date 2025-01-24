import { Entity, Column, ManyToOne, OneToMany } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { IMenu } from '../interfaces';

@Entity('menu')
export class Menu extends CoreEntity implements IMenu {
  @Column()
  title: string;

  @Column()
  link: string;

  @ManyToOne(() => Menu, (menu) => menu.children, { nullable: true, onDelete: 'CASCADE' })
  parent: Menu;

  @OneToMany(() => Menu, (menu) => menu.parent)
  children: Menu[];

  @Column({ default: 0 })
  order: number;
}
