import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { Product } from './product.entity';
import { Order } from './order.entity';

@Entity('order_item')
export class OrderItem extends CoreEntity {
  @ManyToOne(() => Order, (order) => order.orderItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => Product, (product) => product.orderItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @Column()
  productId: number;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ type: 'jsonb', nullable: true })
  variation?: Record<string, any>;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;
}
