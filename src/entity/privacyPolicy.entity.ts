import { Entity, Column, ManyToOne } from 'typeorm';
import { Product } from './product.entity';
import { CoreEntity } from './coreEntity.entity';
import { User } from './user.entity';

@Entity('privacyPolicy')
export class PrivacyPolicy extends CoreEntity {
  @Column()
  title: string;

  @Column()
  content: string;

  @Column({ default: true })
  isPublished: boolean;
}
