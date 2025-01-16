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
  description: string;

  @Column()
  quantity: number;

  @Column()
  slug: string;

  @Column()
  @ManyToOne(() => Brand, (brand) => brand)
  brand: Brand;

  @Column()
  @ManyToMany(() => Category, (category) => category)
  category: Category[];

  @Column()
  sold: number;

  @Column()
  discount: number;

  @Column({ type: 'simple-array' })
  images: string[];

  @Column()
  totalRatings: number;

  @Column()
  averageRating: number;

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
  // sale_price?: number;
  // max_price?: number;
  // min_price?: number;
  // sku?: string;
  // gallery?: Attachment[];
  // image?: Attachment;
  // status: ProductStatus;
  // height?: string;
  // length?: string;
  // width?: string;
  // price?: number;
  // quantity: number;
  // unit: string;
  // ratings: number;
  // in_wishlist: boolean;
  // my_review?: Review[];
  // visibility?: string;
}
