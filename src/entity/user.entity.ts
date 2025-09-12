import bcrypt from 'bcryptjs';
import { AfterLoad, BeforeInsert, BeforeUpdate, Column, Entity, OneToMany } from 'typeorm';
import { IUser } from '../interfaces';
import { CoreEntity } from './coreEntity.entity';
import { Order } from './order.entity';
import { Review } from './review.entity';
import { Wishlist } from './wishlist.entity';

@Entity('user')
export class User extends CoreEntity implements IUser {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', select: false, length: 255, nullable: true })
  password: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  googleId: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  image: string;

  @Column({ type: 'varchar', select: false, length: 255, nullable: true })
  tempPassword: string;

  @Column({ default: 'user', type: 'varchar', length: 10 })
  role: string;

  @OneToMany(() => Wishlist, (wishlist) => wishlist.user)
  wishlist: Wishlist[];

  @OneToMany(() => Order, (order) => order.customer)
  orders: Order[];

  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];

  @Column({ type: 'boolean', default: false })
  isEmailVerified: boolean;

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

  public async checkEmail(email: string) {
    if (email === this.email) {
      return true;
    }
    return false;
  }
}
