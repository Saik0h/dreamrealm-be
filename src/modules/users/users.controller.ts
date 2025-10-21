import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getMany() {
    return this.usersService.getMany();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.usersService.getOneById(+id);
  }

  
}
