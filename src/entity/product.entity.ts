import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { IProduct } from '../interfaces';
import { Brand } from './brand.entity';
import { Category } from './category.entity';
import { Collection } from './collection.entity';
import { CoreEntity } from './coreEntity.entity';
import { Menu } from './menu.entity';
import { OrderItem } from './orderItems.entity';
import { Question } from './question.entity';
import { Review } from './review.entity';
import { WholeSalePrice } from './wholesalePrice.entity';
import { Wishlist } from './wishlist.entity';

@Entity('product')
export class Product extends CoreEntity implements IProduct {
  @Column()
  name: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  salePrice: number;

  @Column({ type: 'jsonb', nullable: true })
  description: { title: string; content: string }[];

  @Column()
  quantity: number;

  @Column()
  slug: string;

  @Column()
  sku: string;

  // ✅ Safe deletion of brand
  @ManyToOne(() => Brand, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'brandId' })
  brand: Brand;

  @Column({ nullable: true })
  brandId: number;

  // ✅ Safe deletion of category - handled on owning side
  @ManyToMany(() => Category, (category) => category.products, {
    onDelete: 'CASCADE', // Ensures product_category join rows are deleted
  })
  @JoinTable()
  category: Category[];

  @Column({
    type: 'jsonb',
    array: false,
    default: () => "'[]'",
    nullable: false,
  })
  variation: Array<any>;

  @Column({
    type: 'jsonb',
    array: false,
    default: () => "'[]'",
    nullable: false,
  })
  variationQuantity: Array<any>;

  @Column({
    type: 'jsonb',
    array: false,
    default: () => "'[]'",
    nullable: false,
  })
  specifications: Array<any>;

  // ✅ Safe deletion of relatedProducts entries in join table
  @ManyToMany(() => Product, {
    onDelete: 'CASCADE',
  })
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

  // ✅ Safe if product is deleted — questions will also be deleted
  @OneToMany(() => Question, (question) => question.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  questions: Question[];

  @OneToMany(() => Wishlist, (wishlist) => wishlist.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  wishlists: Wishlist[];

  @ManyToMany(() => Collection, (collection) => collection.products, {
    onDelete: 'CASCADE',
  })
  collections: Collection[];

  @OneToMany(() => Review, (review) => review.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  reviews: Review[];

  @Column({ type: 'float', default: 0 })
  deliveryFee: number;

  // ✅ Safe deletion of join table when product or menu is deleted
  @ManyToMany(() => Menu, (menu) => menu.products, {
    onDelete: 'CASCADE',
  })
  menus: Menu[];

  @Column({ nullable: true })
  status: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  averageRating: number;

  // ✅ Safe deletion of product removes wholesale prices
  @OneToMany(() => WholeSalePrice, (tier) => tier.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  wholeSalePrices: WholeSalePrice[];

  // ✅ Safe deletion of product removes order items
  @OneToMany(() => OrderItem, (orderItem) => orderItem.product, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  orderItems: OrderItem[];
}
