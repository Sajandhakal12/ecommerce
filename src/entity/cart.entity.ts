import { Entity, Column, OneToMany } from 'typeorm';
import { CartItem } from './cartItem.entity';
import { CoreEntity } from './coreEntity.entity';

@Entity('cart')
export class Cart extends CoreEntity {
  @Column()
  user: number;

  @OneToMany(() => CartItem, (cartItem) => cartItem.cart, { cascade: true })
  items: CartItem[];

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  totalPrice: number;
}
