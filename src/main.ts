
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as fs from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validasi data API
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Konfigurasi Swagger dan JWT Authentication
  const config = new DocumentBuilder()
    .setTitle('WisataKu API')
    .setDescription('Dokumentasi API untuk aplikasi WisataKu')
    .setVersion('1.0')
    .addTag('destinasi')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Masukkan access_token JWT dari hasil login',
      },
      'bearer',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Halaman Swagger
  SwaggerModule.setup('api/docs', app, document);

  // Simpan dokumentasi OpenAPI
  fs.writeFileSync(
    './openapi.json',
    JSON.stringify(document, null, 2),
  );

  // Port aplikasi
  await app.listen(3001);

  console.log('WisataKu API berjalan di http://localhost:3001');
  console.log('Swagger UI: http://localhost:3001/api/docs');
}

bootstrap();
