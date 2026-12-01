import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, CanActivate, ExecutionContext } from '@nestjs/common';
import { jest } from '@jest/globals';
import request from 'supertest';

import { DestinasiController } from '../src/destinasi/destinasi.controller';
import { DestinasiService } from '../src/destinasi/destinasi.service';
import { JwtAuthGuard } from '../src/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../src/auth/guards/roles.guard';

describe('DestinasiController (e2e)', () => {
  let app: INestApplication;

  const dataDestinasi = {
    nama: 'Pantai Kuta',
    deskripsi: 'Pantai populer di Lombok',
    lokasi: 'Lombok Tengah',
    hargaTiket: 15000,
  };

  const destinasiMock = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    findUlasan: jest.fn(),
    findFasilitas: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  let jwtGuard: CanActivate;
  let rolesGuard: CanActivate;

  beforeAll(async () => {
    jwtGuard = {
      canActivate: (context: ExecutionContext) => {
        const req = context.switchToHttp().getRequest();
        const authorization = req.headers.authorization;

        if (!authorization) {
          return false;
        }

        if (authorization === 'Bearer token-admin') {
          req.user = { id: 1, role: 'admin' };
          return true;
        }

        if (authorization === 'Bearer token-user') {
          req.user = { id: 2, role: 'user' };
          return true;
        }

        return false;
      },
    };

    rolesGuard = {
      canActivate: (context: ExecutionContext) => {
        const req = context.switchToHttp().getRequest();
        return req.user?.role === 'admin';
      },
    };

    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        controllers: [DestinasiController],
        providers: [
          {
            provide: DestinasiService,
            useValue: destinasiMock,
          },
        ],
      })
        .overrideGuard(JwtAuthGuard)
        .useValue(jwtGuard)
        .overrideGuard(RolesGuard)
        .useValue(rolesGuard)
        .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /destinasi - berhasil tanpa token (200)', async () => {
    destinasiMock.findAll.mockReturnValue([]);

    await request(app.getHttpServer())
      .get('/destinasi')
      .expect(200);
  });

  it('POST /destinasi - ditolak tanpa token (403)', async () => {
    await request(app.getHttpServer())
      .post('/destinasi')
      .send(dataDestinasi)
      .expect(403);
  });

  it('POST /destinasi - ditolak untuk user biasa (403)', async () => {
    await request(app.getHttpServer())
      .post('/destinasi')
      .set('Authorization', 'Bearer token-user')
      .send(dataDestinasi)
      .expect(403);
  });

  it('POST /destinasi - berhasil untuk admin (201)', async () => {
    destinasiMock.create.mockReturnValue({
      id: 1,
      ...dataDestinasi,
    });

    await request(app.getHttpServer())
      .post('/destinasi')
      .set('Authorization', 'Bearer token-admin')
      .send(dataDestinasi)
      .expect(201);
  });
});
