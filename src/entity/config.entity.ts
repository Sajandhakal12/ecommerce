import { Entity, Column } from 'typeorm';
import { CoreEntity } from './coreEntity.entity';

@Entity('config')
export class Config extends CoreEntity {
  @Column({ type: 'text', nullable: true })
  copyrightText: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  logoUrl: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phoneNumber: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  salesEmail: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  whatsapp: string;

  @Column({ type: 'numeric', nullable: true })
  latitude: number;

  @Column({ type: 'numeric', nullable: true })
  longitude: number;

  @Column({ type: 'json', nullable: true })
  socialMediaLinks: { name: string; url: string; icon: string }[];

  @Column({ type: 'json', nullable: true })
  quickLinks: { name: string; lists: { label: string; url: string }[] }[];

  @Column({ type: 'json', nullable: true })
  heroSection: {
    backgroundImage: string;
    image: string;
    title: string;
    subTitle: string;
    link: string;
    buttonText: string;
  }[];
}
