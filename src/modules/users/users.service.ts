import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './contracts/entities/user.entity';
import { DatabaseService } from '../../database/database.service';
import { RegisterDto } from '../auth/contracts/dto/register.dto';
import { UserServiceContract } from './contracts/UserService.interface';

@Injectable()
export class UsersService implements UserServiceContract {
  constructor(private readonly prisma: DatabaseService) { }

  async getMany(): Promise<Omit<User, "password">[]> {
    const users = await this.prisma.user.findMany() || [];

    return users.map((u) => {
      const { username, createdAt, email, id, name } = u
      const user = { id, name: name || "", username, email, createdAt }
      return user as unknown as Omit<User, "password">
    })
  }

  async getOneById(id: number): Promise<Omit<User, "password">> {
    const userfromdb = await this.prisma.user.findUnique({ where: { id } });
    if (!userfromdb) throw new NotFoundException('User Not found');

    const user = {
      username: userfromdb.username,
      email: userfromdb.email,
      createdAt: userfromdb.createdAt,
      name: userfromdb.name || "",
      id: String(userfromdb.id)
    }

    return user;
  }

  async getOneByEmail(email: string): Promise<Omit<User, "password">> {
    const u = await this.prisma.user.findUnique({ where: { email } });
    if (!u) throw new NotFoundException('User Not found');
    const { createdAt, name, id, username, } = u
    return { email: u.email, name: name || "", id: String(id), username, createdAt };
  }

  async getOneByUsername(username: string): Promise<Omit<User, "password">> {
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (!user) throw new NotFoundException('User Not found');
    const { createdAt, email, name, id } = user
    return { email, id: String(id), name: name || "", createdAt, username: user.username };
  }

  async createNewUser(data: RegisterDto) {
    return await this.prisma.user.create({ data });
  }

}




