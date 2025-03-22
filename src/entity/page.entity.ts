import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';

@Entity('page')
export class Page extends CoreEntity {
  @Column({ unique: true })
  slug: string;

  @Column()
  title: string;

  @Column('text')
  content: string;
}
