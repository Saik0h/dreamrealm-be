import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './contracts/dto/login.dto';
import { Bcrypt } from './bcrypt.service';
import { AuthServiceContract } from './contracts/AuthService.interface';
import { RegisterDto } from './contracts/dto/register.dto';
import { LoginResponse } from './contracts/dto/login-response.dto';
import { RegisterResponse } from './contracts/dto/register-response.dto';

@Injectable()
export class AuthService implements AuthServiceContract {
  constructor(private readonly users: UsersService, private readonly jwt: JwtService, private readonly bcrypt: Bcrypt) { }

  async login(data: LoginDto): Promise<LoginResponse> {
    const user = await this.users.getOneByEmail(data.email)
    const isPasswordValid = await this.bcrypt.comparePassword(data.password, user.password)

    if (!isPasswordValid) throw new UnauthorizedException("Invalid Credentials")

    const access_token = await this.jwt.signAsync({ sub: user.uuid, name: user.name })

    return { access_token }
  }


  async register(body: RegisterDto): Promise<RegisterResponse> {
    const isEmailTaken = !!await this.users.getOneByEmail(body.email);
    if (isEmailTaken) throw new ConflictException("There is already a user with that email")
    const isUsernameTaken = !!await this.users.getOneByUsername(body.username);
    if (isUsernameTaken) throw new ConflictException("There is already a user with that username")

    return this.users.createNewUser(body)
  }

  async logout(): Promise<void> {
    return
  }



}
