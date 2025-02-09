import { Column, Entity } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { OrderStatusType } from '../interfaces';

@Entity('orderStatus')
export class OrderStatus extends CoreEntity {
  @Column({ type: 'enum', enum: OrderStatusType, default: OrderStatusType.PENDING })
  name: string;
}
