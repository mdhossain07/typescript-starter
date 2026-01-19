import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from 'src/users/dto/login-user.dto';
import { AuthGuard } from './guards/auth.guard';
import type { Request } from 'express';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { SkipAuth } from './decorators/skipAuth.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @SkipAuth()
  @Post('register')
  @UsePipes(new ValidationPipe())
  async register(@Body() registerDto: CreateUserDto) {
    const user = await this.authService.register(registerDto);
    return {
      data: user,
      success: true,
      message: 'User registered successfully!',
    };
  }

  @SkipAuth()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  @UsePipes(new ValidationPipe())
  async login(@Body() loginDto: LoginUserDto) {
    const user = await this.authService.login(
      loginDto.email,
      loginDto.password,
    );
    return {
      data: user,
      success: true,
      message: 'Logged in Successfully!',
    };
  }

  @Get('profile')
  @UseGuards(AuthGuard)
  async profile(@Req() req: Request) {
    return req.user;
  }

  @Post('refresh-token')
  async refreshToken(@Body('refreshToken') refreshToken: string) {
    const token = await this.authService.refreshToken(refreshToken);
    return {
      data: { accessToken: token },
      success: true,
      message: 'Token Refreshed Successfully!',
    };
  }
}
