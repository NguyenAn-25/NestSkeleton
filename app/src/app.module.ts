import { Logger, Module, OnModuleInit } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/example_module/example/example.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './core/config/data_source';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRoot(dataSourceOptions),

    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  // Inject DataSource của TypeORM
  constructor(private readonly dataSource: DataSource) {}

  async onModuleInit() {
    try {
      // Bắt buộc kiểm tra kết nối thực tế bằng một câu query nhẹ
      await this.dataSource.query('SELECT 1');
      this.logger.log('✅ PostgreSQL connected successfully!');
    } catch (error) {
      this.logger.error('❌ PostgreSQL connection failed:', error);
    }
  }
}
