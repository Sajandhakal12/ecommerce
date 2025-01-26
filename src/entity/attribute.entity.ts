import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { IAttribute, AttributeType } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';

@Entity('attribute')
export class Attribute extends CoreEntity implements IAttribute {
  @Column()
  name: string;

  @Column()
  code: string;

  @Column({ type: 'enum', enum: AttributeType, default: AttributeType.SELECT })
  type: AttributeType;

  @Column({ type: 'boolean', default: false })
  isRequired: boolean;

  @Column({ type: 'boolean', default: false })
  isFilterable: boolean;

  @Column({ type: 'boolean', default: false })
  isPublished: boolean;

  @Column({ type: 'simple-array' })
  options: string[];
}
