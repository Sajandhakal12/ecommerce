import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IProduct } from '../interfaces';

@Entity()
export class Product implements IProduct {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column()
  price: number;

  @Column({ type: 'varchar', length: 255 })
  description: string;

  @Column()
  quantity: number;

  @Column({ type: 'varchar', length: 255 })
  slug: string;

  @Column({ type: 'varchar', length: 255 })
  brand: string;

  @Column()
  category: number;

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

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean;
}
