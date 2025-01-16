import { Column, Entity, ManyToOne } from 'typeorm';
import { ICategory } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';

@Entity()
export class Category extends CoreEntity implements ICategory {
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

  @Column({ type: 'boolean', default: false })
  isPublished: boolean;
}
