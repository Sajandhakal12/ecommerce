import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import { IOrder, PaymentGatewayType, PaymentStatusType } from '../interfaces';
import { Area } from './area.entity'; // Import Area entity
import { City } from './city.entity'; // Import City entity
import { CoreEntity } from './coreEntity.entity';
import { OrderItem } from './orderItems.entity';
import { OrderStatus } from './orderStatus.entity';
import { User } from './user.entity';
import { Vendor } from './vendors.entity';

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

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order, { cascade: true })
  orderItems: OrderItem[];

  @Column({ nullable: true })
  billingAddress: String;

  @Column({ nullable: true })
  fullName: String;

  @Column({ nullable: true })
  region: String;

  @Column({ nullable: true })
  phone: String;

  // Replace string column with relation to City entity
  @ManyToOne(() => City, (city) => city.orders, {
    onDelete: 'SET NULL',
    nullable: true,
    eager: true, // Optional: automatically load city relation
  })
  city: City;

  @Column({ nullable: true })
  buildingNo: String;

  // Replace string column with relation to Area entity
  @ManyToOne(() => Area, (area) => area.orders, {
    onDelete: 'SET NULL',
    nullable: true,
    eager: true, // Optional: automatically load area relation
  })
  area: Area;

  @Column({ nullable: true })
  colony: String;

  @Column({ nullable: true })
  email: String;

  @Column({ nullable: true })
  remark: String;
  products: boolean;

  @ManyToOne(() => Vendor, (vendor) => vendor.orders, { onDelete: 'CASCADE' })
  vendor: Vendor;

  @Column({ nullable: true })
  deliveryName: string;

  @Column({ nullable: true })
  deliveryManPhone: string;
}
