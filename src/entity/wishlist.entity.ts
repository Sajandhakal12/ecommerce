import { Entity, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './user.entity'; // Assuming a User entity exists
import { Product } from './product.entity'; // Assuming a Product entity exists
import { CoreEntity } from './coreEntity.entity';

@Entity()
export class Wishlist extends CoreEntity {
  //   @ManyToOne(() => User, (user) => user.wishlist, { onDelete: 'CASCADE' })
  //   user: User;
  //   @ManyToOne(() => Product, (product) => product.wishlists, { onDelete: 'CASCADE' })
  //   product: Product;
}
