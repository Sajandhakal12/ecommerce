import { MigrationInterface, QueryRunner } from 'typeorm';

import { AppDataSource } from '../db';
import { User } from '../entity';

export class SeedUser1590519635402 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<any> {
    let user = new User();
    const userRepository = AppDataSource.getRepository(User);

    user.name = 'Walter Green';
    user.email = 'admin1@admin.com';
    user.password = 'password2';
    user.role = 'admin';
    await userRepository.save(user);
  }

  public async down(queryRunner: QueryRunner): Promise<any> {
    console.log('Not implemented');
  }
}
