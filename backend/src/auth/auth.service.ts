import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  validateUser(profile: any): any {
    return profile;
  }
}
