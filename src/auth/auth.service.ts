import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { comparePassword } from 'src/utils/bcrypt.utils';
import { UserService } from '../users/user.service';
import { GetSecretKeyResult, JwtOptionsFactory, JwtService } from '@nestjs/jwt';
import { User } from 'generated/prisma/client';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  private generateAccessToken(user: User): Promise<string> {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return this.jwtService.signAsync(payload, {
      expiresIn: '15m',
      secret: process.env.JWT_ACCESS_TOKEN_SECRET,
    });
  }

  private generateRefreshToken(user: User): Promise<string> {
    const payload = { sub: user.id };
    return this.jwtService.signAsync(payload, {
      expiresIn: '7d',
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
    });
  }

  async register(userPayload: CreateUserDto) {
    const { email } = userPayload;
    const existingUser = await this.userService.getUserByEmail(email);

    if (existingUser) {
      throw new ConflictException('User already exists');
    }
    const user = await this.userService.createUser(userPayload);
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.userService.getUserByEmail(email);

    if (!user) {
      throw new NotFoundException('User or password didnt match');
    }

    const isPasswordMatched = await comparePassword(password, user.password);

    if (!isPasswordMatched) {
      throw new NotFoundException('User or password didnt match');
    }

    const { password: userPassword, ...rest } = user;

    const accessToken = await this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user);

    return {
      user: { ...rest },
      tokens: {
        accessToken,
        refreshToken,
      },
    };
  }

  async refreshToken(token: string) {
    const payload = await this.jwtService.verifyAsync(token, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
    });

    const user = await this.userService.getUserById(payload.sub);

    if (!user) {
      throw new NotFoundException('Invalid Token');
    }

    return await this.generateAccessToken(user);
  }
}
