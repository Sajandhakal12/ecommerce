import { Column, Entity, ManyToOne } from 'typeorm';
import { Cart } from './cart.entity';
import { CoreEntity } from './coreEntity.entity';
import { Product } from './product.entity'; // Assuming a Product entity exists

@Entity('cart_item')
export class CartItem extends CoreEntity {
  @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
  cart: number;

  @ManyToOne(() => Product, { onDelete: 'CASCADE' })
  product: Product;

  @Column('int')
  quantity: number;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  basePrice: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  variationAmount: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column({ type: 'simple-json', nullable: true })
  variation: Record<string, any>;
}
