import { Column, Entity } from 'typeorm';
import { IVendor } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';

@Entity('vendor')
export class Vendor extends CoreEntity implements IVendor {
  @Column()
  owner: string;

  @Column()
  is_active: boolean;

  @Column()
  name: string;

  @Column()
  slug: string;

  @Column()
  description: string;

  @Column()
  cover_image: string;

  @Column()
  logo: string;

  @Column()
  address: string;
}

// staffs?: User[];
// orders_count: number;
// products_count: number;
// balance?: Balance;
// settings?: ShopSettings;
