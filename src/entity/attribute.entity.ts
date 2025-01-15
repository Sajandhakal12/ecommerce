import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IAttribute, AttributeType } from '../interfaces';

@Entity()
export class Attribute implements IAttribute {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  code: string;

  @Column()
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
