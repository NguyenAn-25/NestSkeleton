import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/example_module/example/example.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './core/config/data_source';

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
export class AppModule {}
