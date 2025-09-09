// area.entity.ts
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { City } from './city.entity';
import { CoreEntity } from './coreEntity.entity';

@Entity()
export class Area extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // delivery fee for this area
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  deliveryFee: number;

  @ManyToOne(() => City, (city) => city.areas, { onDelete: 'CASCADE' })
  city: City;
}
