import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersContract } from './users.interface';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService implements UsersContract {
  users: User[] = []
  constructor() {
  }

  getAll() {
    return this.users;
  }

  getOneById(id: string) {
    const user = this.users.find(u => u.id === id)
    if (!user) throw new NotFoundException("User Not found")
    return user
  };
}
