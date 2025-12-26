import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { Prisma } from 'generated/prisma/client';

@Controller()
export class AppController {
  constructor(private readonly userService: UserService) {}

  @Get('users')
  async getUsers() {
    return await this.userService.getUsers();
  }

  @Post('users')
  async createUser(@Body() userData: Prisma.UserCreateInput) {
    return await this.userService.createUser(userData);
  }

  @Get('users/:id')
  async getUserById(@Param('id') id: string) {
    return await this.userService.getUserById(Number(id));
  }

  @Delete('users/:id')
  async deleteUser(@Param('id') id: string) {
    return await this.userService.deleteUser(Number(id));
  }
}
