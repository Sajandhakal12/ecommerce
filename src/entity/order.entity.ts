import { Column, ManyToOne } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { OrderStatusType, PaymentStatusType } from 'src/interfaces';
import { User } from './user.entity';

export class Order extends CoreEntity {
  @Column({ generated: 'uuid' })
  trackingNumber: string;

  @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
  customer: number;

  @Column()
  status: string;

  @Column({ type: 'enum', enum: OrderStatusType, default: OrderStatusType.PENDING })
  orderStatus: string;

  @Column({ type: 'enum', enum: PaymentStatusType, default: PaymentStatusType.PENDING })
  paymentStatus: string;

  @Column()
  amount: number;

  @Column()
  paidTotal: number;

  @Column({ nullable: true })
  paymentId?: string;

  @Column()
  paymentGateway: string;

  @Column({ nullable: true })
  coupon?: number;

  @Column()
  shop: number;

  @Column({ nullable: true, default: 0 })
  discount?: number;

  @Column()
  deliveryFee: number;

  @Column()
  products: number[];

  @Column({ nullable: true })
  billingAddress: number;
}
