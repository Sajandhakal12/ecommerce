import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';

@Entity('coupon')
export class Coupon extends CoreEntity {
  @Column({ unique: true })
  code: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  discountAmount: number | null;

  @Column('decimal', { precision: 5, scale: 2, nullable: true })
  discountPercentage: number | null;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  minPurchaseAmount: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  maxPurchaseAmount: number;

  @Column('int', { default: 1 })
  maxUsage: number;

  @Column('int', { default: 1 })
  maxUsagePerUser: number;

  @Column({ nullable: true })
  activeFrom: string;

  @Column({ nullable: true })
  expiresAt: string | null;
}
