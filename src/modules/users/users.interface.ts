import { User } from "./entities/user.entity"

export interface UsersContract {
    getOneById: (id: string) => User
    getAll: () => User[]
}