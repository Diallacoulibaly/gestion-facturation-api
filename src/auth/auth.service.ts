import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { AuthDto } from './dto/auth.dto';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async signIn({ email, password }: AuthDto) {
    const user = await this.userService.findOne(email);
    const comp = await compare(password, user.password);
    if (!comp) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.id, userName: user.email, role: user.role };
    const token = await this.jwtService.signAsync(payload);
    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        password: user.password,
        role: user.role,
      },
    };
  }
}
