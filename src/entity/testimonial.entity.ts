import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';

@Entity('testimonial')
export class Testimonial extends CoreEntity {
  @Column('text')
  content: string;

  @Column()
  author: string;

  @Column({ nullable: true })
  position: string;

  @Column({ nullable: true })
  company: string;

  @Column({ nullable: true })
  image: string;

  @Column({ default: true })
  published: boolean; // Indicates if the testimonial is approved for display
}
