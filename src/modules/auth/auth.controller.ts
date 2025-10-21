import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './contracts/dto/login.dto';
import { RegisterDto } from './contracts/dto/register.dto';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LoginResponse } from './contracts/dto/login-response.dto';
import { RegisterResponse } from './contracts/dto/register-response.dto';

@ApiTags("auth")
@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) { }


  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: HttpStatus.OK, type: LoginResponse })
  @Post("login")
  login(@Body() body: LoginDto) {
    return this.authService.login(body)
  }


  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: HttpStatus.OK, type: RegisterResponse })
  @Post("register")
  register(@Body() body: RegisterDto) {
    return this.authService.register(body)
  }


  @ApiResponse({ status: HttpStatus.NO_CONTENT })
  @Post("logout")
  logout() {
    return this.authService.logout()
  }
}
