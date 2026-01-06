import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  NotFoundException,
} from '@nestjs/common';
import { PostService } from '../post.service';

@Injectable()
export class PostExistPipe implements PipeTransform {
  constructor(private readonly postService: PostService) {}
  async transform(value: any, metadata: ArgumentMetadata) {
    const post = await this.postService.getPostById(value);

    if (!post) {
      throw new NotFoundException(`Post with id ${value} not found`);
    }

    return value;
  }
}
