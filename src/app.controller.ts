import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { Prisma } from 'generated/prisma/client';
import { PostService } from './post.service';

@Controller()
export class AppController {
  constructor(
    private readonly userService: UserService,
    private readonly postService: PostService,
  ) {}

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

  // posts routes
  @Get('posts')
  async getPosts() {
    return await this.postService.getPosts();
  }

  @Get('posts/:id')
  async getPostById(@Param('id') id: string) {
    return await this.postService.getPostById(Number(id));
  }

  @Post('posts')
  async createPost(@Body() postData: Prisma.PostCreateInput) {
    return await this.postService.createPost(postData);
  }

  @Delete('posts/:id')
  async deletePost(@Param('id') id: string) {
    return await this.postService.deletePost(Number(id));
  }
}
