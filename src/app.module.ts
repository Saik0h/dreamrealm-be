import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './modules/users/users.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [AuthModule, DatabaseModule, UsersModule, JwtModule.register({
    global: true,
    secret: "",
    signOptions: { expiresIn: 3600 }
  })],
})
export class AppModule { }
