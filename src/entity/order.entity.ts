import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { IOrder, PaymentGatewayType, PaymentStatusType } from '../interfaces';
import { User } from './user.entity';
import { OrderStatus } from './orderStatus.entity';
import { Product } from './product.entity';

@Entity('order')
export class Order extends CoreEntity implements IOrder {
  @Column({ generated: 'uuid' })
  trackingNumber: string;

  @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
  customer: User;

  @OneToMany(() => OrderStatus, (orderStatus) => orderStatus.order, { onDelete: 'CASCADE' })
  orderStatus: OrderStatus[];

  @Column({ type: 'enum', enum: PaymentStatusType, default: PaymentStatusType.PENDING })
  paymentStatus: string;

  @Column()
  amount: number;

  @Column()
  paidTotal: number;

  @Column({ nullable: true })
  paymentId?: string;

  @Column({ type: 'enum', enum: PaymentGatewayType, default: PaymentGatewayType.CASH_ON_DELIVERY })
  paymentGateway: string;

  @Column({ nullable: true })
  coupon?: number;

  @Column({ nullable: true })
  shop: number;

  @Column({ nullable: true, default: 0 })
  discount?: number;

  @Column({ nullable: true })
  deliveryFee?: number;

  @ManyToMany(() => Product, (product) => product.orders, { onDelete: 'CASCADE' })
  @JoinTable()
  products: Product[];

  @Column({ nullable: true })
  billingAddress: String;
}
