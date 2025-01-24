import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IToken } from '../interfaces';

@Entity('token')
export class Token implements IToken {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  token: string;

  @Column({ type: 'varchar', length: 255 })
  user: number;

  @Column({ type: 'varchar', length: 255 })
  type: string;

  @Column({ type: 'varchar', length: 255 })
  expires: Date;

  @Column({ type: 'boolean' })
  blacklisted: boolean;
}
