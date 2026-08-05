import { Module } from '@nestjs/common';
import { UsersController } from './example.controller';
import { UsersService } from './example.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entity/example.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}