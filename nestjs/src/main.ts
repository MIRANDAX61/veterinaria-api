
import 'dotenv/config';

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

import { AppModule, ObserveInstrument } from './app.module.js';
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // Validación global de los DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Manejo global de errores de Prisma
  app.useGlobalFilters(new PrismaExceptionFilter());

  // Configuración de Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Veterinaria API')
    .setDescription(
      'API REST para la gestión integral de una clínica veterinaria. ' +
      'Permite administrar propietarios, mascotas, medicamentos y recetas.',
    )
    .setVersion('1.0.0')
    .addTag('Medicamentos', 'Gestión del inventario de medicamentos.')
    .addTag('Recetas', 'Gestión de recetas y tratamientos veterinarios.')
    .addTag('Mascotas', 'Registro y administración de mascotas.')
    .addTag('Propietarios', 'Registro y administración de propietarios.')
    .build();

  const documentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api/docs', app, documentFactory, {
    customSiteTitle: 'Veterinaria API | Documentación',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
    },
  });

  const port = process.env.PORT ?? 3000;

  await app.listen(port);

  console.log(`🐾 Veterinaria API: http://localhost:${port}`);
  console.log(`📚 Swagger: http://localhost:${port}/api/docs`);
}

await bootstrap();
