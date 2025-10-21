import { LoginResponse } from "./dto/login-response.dto"
import { LoginDto } from "./dto/login.dto"
import { RegisterResponse } from "./dto/register-response.dto"
import { RegisterDto } from "./dto/register.dto"

export interface AuthServiceContract {
    login(body: LoginDto): Promise<LoginResponse>
    register(body: RegisterDto): Promise<RegisterResponse>
    logout(): Promise<void>
}