import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { IProduct } from '../interfaces';
import { Brand } from './brand.entity';
import { Category } from './category.entity';
import { Question } from './question.entity';
import { CoreEntity } from './coreEntity.entity';
import { Wishlist } from './wishlist.entity';

@Entity('product')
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

  @ManyToOne(() => Brand, (brand) => brand.id)
  brand: number;

  @ManyToMany(() => Category, (category) => category.products, { cascade: true })
  @JoinTable()
  category: Category[];

  @Column({
    type: 'jsonb',
    array: false,
    default: () => "'[]'",
    nullable: false,
  })
  variation: Array<any>;

  @ManyToMany(() => Product, (product) => product, { nullable: true })
  @JoinTable()
  relatedProducts: Product[];

  @Column({ type: 'boolean', default: false })
  isEMIAvailable: boolean;

  @Column({ type: 'simple-array', nullable: true })
  gallery: string[];

  @Column({ nullable: true })
  image: string;

  @Column({ nullable: true })
  height?: string;

  @Column({ nullable: true })
  length?: string;

  @Column({ nullable: true })
  width?: string;

  @Column({ nullable: true })
  weight?: string;

  @Column({ nullable: true })
  unit?: string;

  @Column({ type: 'boolean', default: false })
  isPublished?: boolean;

  @OneToMany(() => Question, (question) => question.product)
  questions: Question[];

  @OneToMany(() => Wishlist, (wishlist) => wishlist.product)
  wishlists: Wishlist[];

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
