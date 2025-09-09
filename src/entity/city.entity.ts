// city.entity.ts
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Area } from './area.entity';
import { CoreEntity } from './coreEntity.entity';

export enum Province {
  KOSHI = 'Koshi Province',
  MADHESH = 'Madhesh Province',
  BAGMATI = 'Bagmati Province',
  GANDAKI = 'Gandaki Province',
  LUMBINI = 'Lumbini Province',
  KARNALI = 'Karnali Province',
  SUDURPASCHIM = 'Sudurpashchim Province',
}

@Entity()
export class City extends CoreEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Area, (area) => area.city)
  areas: Area[];

  @Column({ type: 'enum', enum: Province })
  province: string;
}
