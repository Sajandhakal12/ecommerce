import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { IBlog } from '../interfaces/IBlog';

@Entity('blog')
export class Blog extends CoreEntity implements IBlog {
  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column()
  author: string;

  @Column({ nullable: true })
  image: string;

  // SEO fields
  @Column({ nullable: true })
  metaTitle: string;

  @Column({ nullable: true, length: 160 })
  metaDescription: string;

  @Column('simple-array', { nullable: true })
  metaKeywords: string[];

  @Column({ nullable: true })
  slug: string;

  @Column({ default: true })
  isPublished: boolean;
}
