import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { IProduct } from '../interfaces';
import { Brand } from './brand.entity';
import { Category } from './category.entity';
import { Question } from './question.entity';
import { CoreEntity } from './coreEntity.entity';
import { Wishlist } from './wishlist.entity';
import { Collection } from './collection.entity';
import { Review } from './review.entity';
import { Menu } from './menu.entity';
import { WholeSalePrice } from './wholesalePrice.entity';
import { OrderItem } from './orderItems.entity';

@Entity('product')
export class Product extends CoreEntity implements IProduct {
  @Column()
  name: string;

  @Column()
  price: number;

  @Column()
  salePrice: number;

  @Column({ type: 'jsonb', nullable: true })
  description: { title: string; content: string }[];

  @Column()
  quantity: number;

  @Column()
  slug: string;

  @Column()
  sku: string;

  @ManyToOne(() => Brand, (brand) => brand.id, { cascade: true, onDelete: 'CASCADE', onUpdate: 'CASCADE' })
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

  @Column({ type: 'text', nullable: true, array: true, default: [] })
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
  weight_unit?: string;

  @Column({ nullable: true })
  unit?: string;

  @Column({ type: 'boolean', default: false })
  isPublished?: boolean;

  @OneToMany(() => Question, (question) => question.product)
  questions: Question[];

  @OneToMany(() => Wishlist, (wishlist) => wishlist.product)
  wishlists: Wishlist[];

  @ManyToMany(() => Collection, (collection) => collection.products)
  collections: Collection[];

  @OneToMany(() => Review, (review) => review.product)
  reviews: Review[];

  @Column({ type: 'float', default: 0 })
  deliveryFee: number;

  @ManyToMany(() => Menu, (menu) => menu.products)
  menus: Menu[];

  @Column({ nullable: true })
  status: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  averageRating: number;

  @OneToMany(() => WholeSalePrice, (tier) => tier.product, { cascade: true })
  wholeSalePrices: WholeSalePrice[];

  @OneToMany(() => OrderItem, (orderItem) => orderItem.product, { cascade: true })
  orderItems: OrderItem[];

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
  // in_stock: boolean;
  // is_taxable: boolean;
  // status: ProductStatus;
  // my_review?: Review[];
  // visibility?: string;
}
