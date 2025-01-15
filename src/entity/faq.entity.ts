import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IFaq } from '../interfaces';

@Entity()
export class Faq implements IFaq {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  question: string;

  @Column()
  answer: string;
}
