import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsString } from "class-validator"

export class LoginDto {
    @ApiProperty({ example: 'person@email.com' })
    @IsEmail()
    email: string

    @ApiProperty({ example: 'lKd3$-pO' })
    @IsString()
    password: string
}