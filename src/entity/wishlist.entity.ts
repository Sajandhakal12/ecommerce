import { Entity, ManyToOne } from 'typeorm';
import { User } from './user.entity'; // Assuming a User entity exists
import { Product } from './product.entity'; // Assuming a Product entity exists
import { CoreEntity } from './coreEntity.entity';
import { IWishList } from '../interfaces';

@Entity()
export class Wishlist extends CoreEntity implements IWishList {
  @ManyToOne(() => User, (user) => user.wishlist, { onDelete: 'CASCADE' })
  user: User;
  @ManyToOne(() => Product, (product) => product.wishlists, { onDelete: 'CASCADE' })
  product: Product;
}
