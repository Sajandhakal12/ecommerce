import { Entity, Column, ManyToOne } from 'typeorm';
import { Product } from './product.entity';
import { CoreEntity } from './coreEntity.entity';

@Entity('wholeSalePrice')
export class WholeSalePrice extends CoreEntity {
  @ManyToOne(() => Product, (product) => product.wholeSalePrices, { onDelete: 'CASCADE' })
  product: Product;

  @Column()
  minQuantity: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;
}
