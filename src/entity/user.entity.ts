import { AfterLoad, BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IUser } from '../interfaces';
import bcrypt from 'bcryptjs';

@Entity()
export class User implements IUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', select: false, length: 255 })
  password: string;

  @Column({ type: 'varchar', select: false, length: 255, nullable: true })
  tempPassword: string;

  @Column({ default: 'user', type: 'varchar', length: 10 })
  role: string;

  @Column({ nullable: true })
  createdAt: Date;

  @Column({ nullable: true })
  updatedAt: Date;

  @Column({ nullable: true })
  deletedAt: Date;

  @Column({ type: 'boolean', default: false })
  isDeleted: boolean;

  @AfterLoad()
  loadTempPassword() {
    this.tempPassword = this.password;
  }

  @BeforeInsert()
  @BeforeUpdate()
  public async hashPassword() {
    if (this.password) {
      if (this.tempPassword !== this.password) {
        try {
          this.password = await bcrypt.hash(this.password, 8);
        } catch (e) {}
      }
    }
  }

  public async checkPassword(pw: string) {
    return new Promise((resolve, reject) => {
      bcrypt.compare(pw, this.password, (err, same) => {
        if (err) return reject(err);
        return resolve(same);
      });
    });
  }
}
