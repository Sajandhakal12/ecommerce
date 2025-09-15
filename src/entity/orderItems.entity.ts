import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity('order_item')
export class OrderItem extends CoreEntity {
  @ManyToOne(() => Order, (order) => order.orderItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id' })
  order: number;

  @ManyToOne(() => Product, (product) => product.orderItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @Column({ type: 'integer', default: 1 })
  quantity: number;

  @Column({ type: 'jsonb', nullable: true })
  variation?: Record<string, any>;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  basePrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  variationAdjustment: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;
}
