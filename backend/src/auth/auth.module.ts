import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { Auth0Strategy } from './auth.strategy';

@Module({
  imports: [PassportModule],
  providers: [AuthService, Auth0Strategy],
})
export class AuthModule {}
