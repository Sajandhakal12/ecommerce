import { Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';

export class OrderStatus extends CoreEntity {
  @Column()
  name: string;
}
