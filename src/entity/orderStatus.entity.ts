import { Column, Entity, ManyToOne } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { OrderStatusType } from '../interfaces';
import { Order } from './order.entity';

@Entity('orderStatus')
export class OrderStatus extends CoreEntity {
  @Column({ type: 'enum', enum: OrderStatusType, default: OrderStatusType.PENDING })
  name: string;

  @ManyToOne(() => Order, (order) => order.orderStatus, { onDelete: 'CASCADE' })
  order: number;
}
