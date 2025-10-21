import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, Length } from "class-validator";

export class RegisterDto {

    @ApiProperty()
    @IsEmail()
    email: string

    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsString()
    @Length(3, 20)
    username: string

    @ApiProperty()
    @IsString()
    @Length(6, 30, { message: "Your password must contain between 6 and 30 characteres" })
    password: string
}
