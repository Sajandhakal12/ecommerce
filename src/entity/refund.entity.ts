import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';
// import { Payment } from './payment.entity';

export enum RefundStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  COMPLETED = 'completed',
}

@Entity('refund')
export class Refund extends CoreEntity {
  //   @ManyToOne(() => Payment, (payment) => payment.refunds, { onDelete: 'CASCADE' })
  //   payment: Payment;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number; // Support partial refunds

  @Column({ nullable: true })
  reason: string; // Optional reason for the refund

  @Column({
    type: 'enum',
    enum: RefundStatus,
    default: RefundStatus.PENDING,
  })
  status: RefundStatus;
}
