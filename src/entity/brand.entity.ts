import { Column, Entity } from 'typeorm';
import { IBrand } from '../interfaces';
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

  @Column({ default: true })
  isPublished: boolean;
}
