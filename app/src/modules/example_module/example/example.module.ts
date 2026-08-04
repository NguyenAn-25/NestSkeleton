import { Module } from '@nestjs/common';
import { UsersController } from './example.controller';
import { UsersService } from './example.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}