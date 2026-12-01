import { jest } from '@jest/globals';

import { Test, TestingModule } from '@nestjs/testing';
import {
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;

  const prismaMock = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const jwtMock = {
    signAsync: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule =
      await Test.createTestingModule({
        providers: [
          AuthService,
          {
            provide: PrismaService,
            useValue: prismaMock,
          },
          {
            provide: JwtService,
            useValue: jwtMock,
          },
        ],
      }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('AuthService berhasil dibuat', () => {
    expect(service).toBeDefined();
  });

  it('Registrasi berhasil untuk email baru', async () => {
    const dto = {
      nama: 'Pengguna Test',
      email: 'test@example.com',
      password: 'Password123!',
    };

    prismaMock.user.findUnique.mockResolvedValue(null);

    prismaMock.user.create.mockResolvedValue({
      id: 1,
      nama: dto.nama,
      email: dto.email,
      password: 'hashed-password',
      role: 'user',
    });

    const result = await service.register(dto);

    expect(result.message).toBe('Registrasi berhasil');
    expect(result.user.email).toBe(dto.email);
    expect(result.user.role).toBe('user');
    expect(result.user).not.toHaveProperty('password');

    expect(prismaMock.user.create).toHaveBeenCalledWith({
      data: {
        nama: dto.nama,
        email: dto.email,
        password: expect.any(String),
        role: 'user',
      },
    });

    const savedPassword =
      prismaMock.user.create.mock.calls[0][0].data.password;

    expect(savedPassword).not.toBe(dto.password);
    expect(
      await bcrypt.compare(dto.password, savedPassword),
    ).toBe(true);
  });

  it('Registrasi gagal jika email sudah terdaftar', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'test@example.com',
    });

    await expect(
      service.register({
        nama: 'Pengguna Test',
        email: 'test@example.com',
        password: 'Password123!',
      }),
    ).rejects.toThrow(ConflictException);

    expect(prismaMock.user.create).not.toHaveBeenCalled();
  });

  it('Login berhasil dengan email dan password benar', async () => {
    const password = 'Password123!';
    const hashedPassword = await bcrypt.hash(password, 10);

    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      nama: 'Admin Test',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    });

    jwtMock.signAsync.mockResolvedValue('token-jwt-test');

    const result = await service.login({
      email: 'admin@example.com',
      password,
    });

    expect(result.access_token).toBe('token-jwt-test');
    expect(result.token_type).toBe('Bearer');

    expect(jwtMock.signAsync).toHaveBeenCalledWith({
      sub: 1,
      email: 'admin@example.com',
      role: 'admin',
    });
  });

  it('Login gagal jika email tidak ditemukan', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);

    await expect(
      service.login({
        email: 'tidakada@example.com',
        password: 'Password123!',
      }),
    ).rejects.toThrow(UnauthorizedException);

    expect(jwtMock.signAsync).not.toHaveBeenCalled();
  });

  it('Login gagal jika password salah', async () => {
    const hashedPassword = await bcrypt.hash(
      'PasswordBenar123!',
      10,
    );

    prismaMock.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    });

    await expect(
      service.login({
        email: 'admin@example.com',
        password: 'PasswordSalah123!',
      }),
    ).rejects.toThrow(UnauthorizedException);

    expect(jwtMock.signAsync).not.toHaveBeenCalled();
  });
});

