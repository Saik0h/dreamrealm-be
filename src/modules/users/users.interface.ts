import { Prisma } from '../../../generated/prisma';
import { User } from './entities/user.entity';

export interface UsersContract {
  getOneById: (id: string) => Promise<Prisma.UserGetPayload<{}>>;
  getAll: () => Promise<User[]>;
}
