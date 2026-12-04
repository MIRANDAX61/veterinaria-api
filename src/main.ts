import 'dotenv/config';

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('API Veterinaria')
    .setDescription(
      'Documentación de los endpoints para la gestión de medicamentos, recetas e historial de visitas veterinarias.',
    )
    .setVersion('1.0')
    .addTag('Medicamentos', 'Administración del catálogo de medicamentos')
    .addTag('Recetas', 'Registro y consulta de recetas veterinarias')
    .addTag('Historial de Visitas', 'Registro y consulta de visitas veterinarias')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`API disponible en http://localhost:${port}`);
  console.log(`Swagger disponible en http://localhost:${port}/api`);
}

await bootstrap();
