import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';
import { dataSourceOptions } from '@/core/config/data_source';
import UserSeeder from './user.seeder';

const options: DataSourceOptions & SeederOptions = {
  ...dataSourceOptions,
  seeds: [UserSeeder],
};

const dataSource = new DataSource(options);

dataSource.initialize().then(async () => {
  console.log('🌱 Starting database seeding...');
  await runSeeders(dataSource);
  console.log('🌱 Seeding process completed successfully!');
  process.exit();
}).catch((error) => {
  console.error('❌ Seeding error:', error);
  process.exit(1);
});