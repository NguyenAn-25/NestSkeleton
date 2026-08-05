import "reflect-metadata";
import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import { join } from "path";

// Nạp biến môi trường từ .env
dotenv.config();

// Đường dẫn cho các file entity và migration
const entityPath = join(__dirname, '../../**/*.entity{.ts,.js}').replace(/\\/g, '/');
const migrationPath = join(__dirname, '../database/migrations/*{.ts,.js}').replace(/\\/g, '/');

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: String(process.env.DB_PASSWORD ?? ''),
  database: process.env.DB_DATABASE || 'my_database',
  entities: [entityPath],
  migrations: [migrationPath],
  synchronize: false,
  logging: true,
};

const dataSource = new DataSource(dataSourceOptions);

dataSource.initialize()
  .then(() => {
    console.log('--- DANH SÁCH ENTITIES ĐÃ NẠP ---');
    const entities = dataSource.entityMetadatas.map(meta => ({
      name: meta.name,         // Tên Class Entity (ví dụ: User)
      tableName: meta.tableName, // Tên Bảng dưới DB (ví dụ: users)
      target: meta.target      // Function/Class đại diện
    }));

    console.table(entities); // Dùng console.table nhìn rất đẹp và gọn
  })
  .catch((err) => {
    console.error('Lỗi khi khởi tạo DataSource:', err);
  });
export default dataSource;