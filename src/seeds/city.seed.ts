import { MigrationInterface, QueryRunner } from 'typeorm';

import seedData from '../data/city';
import { AppDataSource } from '../db';
import { Area, City } from '../entity';

export class SeedCity1590519635450 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<any> {
    const cityRepository = AppDataSource.getRepository(City);
    const areaRepository = AppDataSource.getRepository(Area);

    // Clear existing data (optional - be careful in production!)
    await areaRepository.delete({});
    await cityRepository.delete({});
    console.log('Cleared existing data');

    // Seed cities and areas
    for (const cityData of seedData) {
      // Create city
      const city = cityRepository.create({
        name: cityData.name,
        province: cityData.province,
      });

      const savedCity = await cityRepository.save(city);

      // Create areas for this city
      const areas = cityData.areas.map((areaData: any) =>
        areaRepository.create({
          name: areaData.name,
          deliveryFee: areaData.deliveryFee,
          city: savedCity,
        }),
      );

      await areaRepository.save(areas);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<any> {
    const cityRepository = AppDataSource.getRepository(City);
    const areaRepository = AppDataSource.getRepository(Area);

    // Clear existing data (optional - be careful in production!)
    await areaRepository.delete({});
    await cityRepository.delete({});
  }
}
