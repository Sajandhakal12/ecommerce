import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { IBlog } from 'src/interfaces/IBlog';

@Entity('blog')
export class Blog extends CoreEntity implements IBlog {
  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column()
  author: string;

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
  published: boolean;
}
