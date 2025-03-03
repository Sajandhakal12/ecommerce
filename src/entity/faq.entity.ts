import { Column, Entity } from 'typeorm';
import { IFaq } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';

@Entity('faq')
export class Faq extends CoreEntity implements IFaq {
  @Column()
  question: string;

  @Column()
  answer: string;

  @Column({ default: true })
  isPublished: boolean;
}
