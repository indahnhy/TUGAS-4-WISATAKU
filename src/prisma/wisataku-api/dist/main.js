import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as fs from 'fs';
import { AppModule } from './app.module';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const config = new DocumentBuilder()
        .setTitle('Wisataku API')
        .setDescription('Dokumentasi REST API Destinasi Wisata')
        .setVersion('1.0')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
    fs.writeFileSync('./openapi.json', JSON.stringify(document, null, 2));
    await app.listen(3000);
    console.log('Server berjalan di http://localhost:3000');
    console.log('Swagger UI: http://localhost:3000/api/docs');
    console.log('Dokumen OpenAPI tersimpan di openapi.json');
}
bootstrap();
//# sourceMappingURL=main.js.map