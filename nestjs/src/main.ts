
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
      'Permite administrar propietarios, mascotas, veterinarios, ' +
      'medicamentos, recetas e historiales de visitas. ' +
      'Incluye autenticación JWT y autorización por roles.',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .addTag('Autenticación', 'Registro e inicio de sesión.')
    .addTag('Propietarios', 'Gestión de propietarios.')
    .addTag('Mascotas', 'Registro y administración de mascotas.')
    .addTag('Veterinarios', 'Gestión del personal veterinario.')
    .addTag('Medicamentos', 'Gestión del inventario.')
    .addTag('Recetas', 'Recetas y tratamientos veterinarios.')
    .addTag('Historial de visitas', 'Consultas y antecedentes clínicos.')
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
