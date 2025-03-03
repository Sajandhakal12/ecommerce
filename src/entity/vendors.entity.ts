import { Column, Entity } from 'typeorm';
import { IVendor } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';

@Entity('vendor')
export class Vendor extends CoreEntity implements IVendor {
  @Column()
  owner: string;

  @Column({ nullable: true, default: false })
  is_active: boolean;

  @Column()
  name: string;

  @Column({ nullable: true })
  slug: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  cover_image: string;

  @Column({ nullable: true })
  logo: string;

  @Column({ nullable: true })
  address: string;

  @Column({ default: true })
  isPublished: boolean;
}

// staffs?: User[];
// orders_count: number;
// products_count: number;
// balance?: Balance;
// settings?: ShopSettings;
