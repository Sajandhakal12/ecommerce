import { Column, Entity, ManyToMany } from 'typeorm';
import { IBrand } from '../interfaces';
import { Category } from './category.entity';
import { CoreEntity } from './coreEntity.entity';

@Entity('brand')
export class Brand extends CoreEntity implements IBrand {
  @Column()
  cover_image: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  image: string;

  @Column()
  name: string;

  @ManyToMany(() => Category, (product) => product.brands)
  categories: Category[];

  @Column({ default: true })
  isPublished: boolean;
}
