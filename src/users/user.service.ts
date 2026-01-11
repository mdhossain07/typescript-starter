import { Injectable } from '@nestjs/common';
import { Prisma, User } from 'generated/prisma/client';
import { PrismaService } from 'src/prisma.service';
import { hashPassword } from 'src/utils/bcrypt.utils';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  private userResponse = {
    id: true,
    email: true,
    name: true,
    role: true,
  };

  async getUsers(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async createUser(
    data: Prisma.UserCreateInput,
  ): Promise<Omit<User, 'password'>> {
    const { password, ...restData } = data;

    const hashedPassword = await hashPassword(password);
    const createUserPayload = {
      ...restData,
      password: hashedPassword,
    };
    return this.prisma.user.create({
      data: createUserPayload,
      select: this.userResponse,
    });
  }

  async getUserById(id: number): Promise<User> {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async getUserByEmail(email: string): Promise<User> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async deleteUser(id: number): Promise<Omit<User, 'password'>> {
    return this.prisma.user.delete({
      where: { id },
      select: this.userResponse,
    });
  }
}
