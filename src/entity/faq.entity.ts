import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { IFaq } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';

@Entity()
export class Faq extends CoreEntity implements IFaq {
  @Column()
  question: string;

  @Column()
  answer: string;
}
