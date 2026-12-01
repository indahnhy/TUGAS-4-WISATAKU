
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(payload: { sub: number }) {
    console.log('JWT Payload:', payload);

    if (!payload?.sub || !Number.isInteger(payload.sub)) {
      throw new UnauthorizedException('Token JWT tidak valid');
    }

    try {
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
      });

      console.log('User ditemukan:', {
        id: user?.id,
        role: user?.role,
      });

      if (!user) {
        throw new UnauthorizedException('Pengguna tidak ditemukan');
      }

      return {
        userId: user.id,
        email: user.email,
        role: user.role,
      };
    } catch (error) {
      console.error('ERROR JWT VALIDATE:', error);
      throw error;
    }
  }
}
