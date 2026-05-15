import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

import { UsersService } from '../users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UsersRepository } from 'src/users/users.repository';
import { sanitizeUser } from 'src/helpers';
import { ConfigService } from '@nestjs/config';
import { PayloadJWT } from 'src/users/interfaces/user.interface';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private usersRepo: UsersRepository,
    private jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(data: CreateUserDto) {
    let user = await this.usersService.create(data);
    user = user.get({ plain: true });

    return sanitizeUser(user);
  }

  async login(email: string, password: string) {
    const user = await this.usersRepo.findByEmail(email);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const userData = user.get({ plain: true });

    const isMatch = await bcrypt.compare(password, userData.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }
    //  UPDATE LAST LOGIN
    await this.usersRepo.updateLastLogin(userData.id);

    const tokens = this.generateTokens(
      userData.id,
      userData.email,
      userData.role,
    );

    await this.usersService.updateRefreshToken(
      userData.id,
      this.hashToken(tokens.refreshToken),
    );

    return { user: sanitizeUser(userData), ...tokens };
  }

  generateTokens(userId: string, email: string, role: string) {
    const payload = {
      sub: userId,
      email,
      role,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  async refreshToken(refreshToken: string) {
    let payload: PayloadJWT;
    try {
      payload = this.jwtService.verify(refreshToken, {
        secret: this.config.get<string>('jwt.refreshSecret'),
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const hashed = this.hashToken(refreshToken);

    let user = await this.usersService.findOne(payload.sub);
    user = user.get({ plain: true });

    if (user.refresh_token !== hashed) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return this.generateTokens(user.id, user.email, user.role);
  }

  async logout(userId: string) {
    await this.usersService.updateRefreshToken(userId, null);
    return;
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
