import { Column, Entity, ManyToOne } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
import { Order } from './order.entity';
import { Product } from './product.entity';
import { User } from './user.entity';

@Entity('review')
export class Review extends CoreEntity {
  @ManyToOne(() => User, (user) => user.reviews, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Product, (product) => product.reviews, { onDelete: 'CASCADE' })
  product: Product;

  @ManyToOne(() => Order, (order) => order, { onDelete: 'CASCADE', nullable: true })
  order: Order;

  @Column({ type: 'simple-array', nullable: true })
  images: string[];

  @Column({ type: 'numeric', width: 1 })
  rating: number; // Rating between 1-5

  @Column({ type: 'text', nullable: true })
  comment: string;

  @Column({ type: 'boolean', default: false })
  isVerifiedPurchase: boolean; // True if the user has purchased this product
}
