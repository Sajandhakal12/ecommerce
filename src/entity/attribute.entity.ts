import { Column, Entity, JoinTable, ManyToMany } from 'typeorm';
import { AttributeType, IAttribute } from '../interfaces';
import { Category } from './category.entity';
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

  @Column({ type: 'boolean', default: false })
  hasPrice: boolean;

  // ✅ Safe deletion of category - handled on owning side
  @ManyToMany(() => Category, (category) => category.attributes, {
    onDelete: 'CASCADE', // Ensures product_category join rows are deleted
  })
  @JoinTable()
  categories: Category[];
}
