import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreatePostDto {
  @IsString({ message: 'Title must be a string' })
  @Length(3, 200, { message: 'Title must be between 3 and 200 characters' })
  @IsNotEmpty({ message: 'Title is required' })
  title: string;

  @IsString({ message: 'Content must be a string' })
  @Length(3, 200, { message: 'Content must be between 3 and 200 characters' })
  @IsNotEmpty({ message: 'Content is required' })
  content: string;

  @IsNotEmpty({ message: 'Author ID is required' })
  authorId: number;
}
