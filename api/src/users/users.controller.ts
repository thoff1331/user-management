import { Body, Controller, Delete, Get, Param, Post, Patch, HttpCode } from '@nestjs/common';
import { UsersService, User } from './users.service';
import { CreateUserDto } from './create-user.dto';

// Controller = HTTP layer. Thin: maps routes, pulls request data, delegates
// to the service. Base 'users' + global '/api' prefix -> /api/users.
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get()
  findAll(): User[] {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): User {
    return this.usersService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateUserDto): User {
    return this.usersService.create(dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): void {
    return this.usersService.remove(id);
  }
  // ...inside the class:
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: { email: string }) {
    return this.usersService.update(id, body);
  }
}
