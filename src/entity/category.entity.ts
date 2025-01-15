import { Column, Entity, JoinTable, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ICategory } from '../interfaces';

@Entity()
export class Category implements ICategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  image: string;

  @Column()
  details: string;

  @Column()
  slug: string;

  @Column()
  iconName: string;

  @Column()
  type: string;

  @ManyToOne(() => Category, (category) => category, { nullable: true, cascade: true })
  parentCategory: Category;

  @Column({ nullable: true })
  createdAt: Date;

  @Column({ nullable: true })
  updatedAt: Date;

  @Column({ nullable: true })
  deletedAt: Date;

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean;
}
