import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Product } from './product.entity';
import { CoreEntity } from './coreEntity.entity';

@Entity()
export class WholeSalePrice extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Product, (product) => product.wholeSalePrices, { onDelete: 'CASCADE' })
  product: Product;

  @Column()
  minQuantity: number;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;
}
