import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersContract } from './users.interface';
import { User } from './entities/user.entity';
import { DatabaseService } from '../../database/database.service';
import { Prisma } from '../../../generated/prisma';

@Injectable()
export class UsersService implements UsersContract {
  constructor(private readonly prisma: DatabaseService) {}

  async getAll() {
    return await this.prisma.user.findMany();
  }

  async getOneById(id: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { id: +id } });
    if (!user) throw new NotFoundException('User Not found');
    return user;
  }
}
