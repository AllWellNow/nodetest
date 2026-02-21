import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserResponseDto } from './dto/user-response.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.prisma.user.findMany();
    return users.map(this.toResponseDto);
  }

  async findOne(id: string): Promise<UserResponseDto> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return this.toResponseDto(user);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // ensure user exists
    await this.prisma.user.delete({ where: { id } });
  }

  private toResponseDto(user: any): UserResponseDto {
    const { password, ...result } = user;
    return result as UserResponseDto;
  }
}
