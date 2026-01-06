import { Controller } from '@nestjs/common';
import { Get, Post, Body, Param, Delete } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  // users routes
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
