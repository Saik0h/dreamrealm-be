import { User } from "./entities/user.entity"
// Vou precisar criar os tipos especificos de cada response mais tarde...
interface StandardResponse { message: string }
interface ChangePasswordResponse extends StandardResponse { }
interface UserUpdateResponse extends StandardResponse { user: User }

export interface UserServiceContract {
    getOneById(id: number): Promise<Omit<User, "password">>;
    // getProfile(id: number): Promise<User>;
    getMany(): Promise<Omit<User, "password">[]>;
    getOneByUsername(username: string): Promise<Omit<User, "password">>
    getOneByEmail(email: string): Promise<Omit<User, "password">>
    // getOneByUUID(uuid: string): Promise<Omit<User, "password">>
    // update(uuid: string): Promise<UserUpdateResponse>
    // changePassword(uuid: string): Promise<ChangePasswordResponse>
    // delete(uuid: string): Promise<StandardResponse>
}

