import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { PostService } from './post.service';
import { PostExistPipe } from './pipe/post-exist.pipe';
import { CreatePostDto } from './dto/create-post.dto';
import { SkipAuth } from 'src/auth/decorators/skipAuth.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller()
export class PostController {
  constructor(private readonly postService: PostService) {}

  // posts routes
  @Get('posts')
  async getPosts() {
    return await this.postService.getPosts();
  }

  @Get('posts/:id')
  async getPostById(@Param('id', ParseIntPipe, PostExistPipe) id: number) {
    return await this.postService.getPostById(id);
  }

  @Post('posts')
  @UsePipes(new ValidationPipe())
  async createPost(@Body() postData: CreatePostDto) {
    return await this.postService.createPost(postData);
  }

  @Put('posts/:id')
  async updatePost(
    @Param('id', ParseIntPipe, PostExistPipe) id: number,
    @Body() postData: Prisma.PostUpdateInput,
  ) {
    return await this.postService.updatePost(id, postData);
  }

  @Delete('posts/:id')
  async deletePost(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
      PostExistPipe,
    )
    id: number,
  ) {
    return await this.postService.deletePost(id);
  }
}
