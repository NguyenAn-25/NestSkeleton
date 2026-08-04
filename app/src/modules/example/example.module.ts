import { Module } from '@nestjs/common';
import { UsersController } from './example.controller';

@Module({
  controllers: [UsersController],
})
export class UsersModule {}