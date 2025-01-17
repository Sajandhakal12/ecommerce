import { Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { IProduct } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';
import { Brand } from './brand.entity';
import { Category } from './category.entity';

@Entity()
export class Product extends CoreEntity implements IProduct {
  @Column()
  name: string;

  @Column()
  price: number;

  @Column()
  salePrice: number;

  @Column()
  description: string;

  @Column()
  quantity: number;

  @Column()
  slug: string;

  @Column()
  sku: string;

  @Column()
  @ManyToOne(() => Brand, (brand) => brand)
  brand: Brand;

  @Column()
  @ManyToMany(() => Category, (category) => category)
  category: Category[];

  @Column({
    type: 'jsonb',
    array: false,
    default: () => "'[]'",
    nullable: false,
  })
  variation: Array<any>;

  @Column()
  @ManyToMany(() => Product, (product) => product)
  relatedProducts: Product[];

  @Column({ type: 'boolean', default: false })
  isEMIAvailable: boolean;

  @Column({ type: 'simple-array' })
  gallery: string[];

  @Column()
  image: string;

  @Column()
  height?: string;

  @Column()
  length?: string;

  @Column()
  width?: string;

  @Column()
  weight?: string;

  @Column()
  unit?: string;

  @Column({ type: 'boolean', default: false })
  isPublished?: boolean;

  // type: Type;
  // type_id: number;
  // product_type: ProductType;
  // tags?: Tag[];
  // variations?: AttributeValue[];
  // variation_options?: Variation[];
  // pivot?: OrderProductPivot;
  // orders?: Order[];
  // shop: Shop;
  // shop_id: number;
  // related_products?: Product[];
  // description: string;
  // in_stock: boolean;
  // is_taxable: boolean;
  // status: ProductStatus;
  // quantity: number;
  // in_wishlist: boolean;
  // my_review?: Review[];
  // visibility?: string;
}
