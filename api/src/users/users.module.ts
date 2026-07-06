import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

// Module bundles the controller + service. No DB module needed since the
// service holds data in memory.
@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
