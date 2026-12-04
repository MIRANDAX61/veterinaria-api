import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.ts';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10);

  // 1. Usuarios (ADMIN, RECEPCIONISTA, VETERINARIO)
  const usuarios = [
    {
      nombre: 'Administrador General',
      correo: 'admin@veterinaria.com',
      password: passwordHash,
      role: 'ADMIN' as const,
    },
    {
      nombre: 'Laura Recepción',
      correo: 'recepcion@veterinaria.com',
      password: passwordHash,
      role: 'RECEPCIONISTA' as const,
    },
    {
      nombre: 'Dr. Carlos Mendoza',
      correo: 'vet@veterinaria.com',
      password: passwordHash,
      role: 'VETERINARIO' as const,
    },
  ];

  for (const usuario of usuarios) {
    await prisma.usuario.upsert({
      where: { correo: usuario.correo },
      update: {},
      create: usuario,
    });
  }

  // 2. Propietarios
  const prop1 = await prisma.propietario.upsert({
    where: { correo: 'juan.perez@correo.com' },
    update: {},
    create: {
      nombre: 'Juan Pérez',
      telefono: '987654321',
      correo: 'juan.perez@correo.com',
    },
  });

  const prop2 = await prisma.propietario.upsert({
    where: { correo: 'maria.lopez@correo.com' },
    update: {},
    create: {
      nombre: 'María López',
      telefono: '912345678',
      correo: 'maria.lopez@correo.com',
    },
  });

  const prop3 = await prisma.propietario.upsert({
    where: { correo: 'luis.torres@correo.com' },
    update: {},
    create: {
      nombre: 'Luis Torres',
      telefono: '955443322',
      correo: 'luis.torres@correo.com',
    },
  });

  // 3. Mascotas (solo si aún no existen para evitar duplicados)
  const mascotasExistentes = await prisma.mascota.count();
  if (mascotasExistentes === 0) {
    await prisma.mascota.createMany({
      data: [
        {
          nombre: 'Firulais',
          fecha_nacimiento: new Date('2021-05-14'),
          sexo: 'MACHO',
          raza: 'Labrador',
          obs_importantes: 'Alérgico a la penicilina',
          propietario_id: prop1.id,
        },
        {
          nombre: 'Luna',
          fecha_nacimiento: new Date('2022-09-03'),
          sexo: 'HEMBRA',
          raza: 'Golden Retriever',
          obs_importantes: 'Vacunas al día, muy dócil',
          propietario_id: prop1.id,
        },
        {
          nombre: 'Michi',
          fecha_nacimiento: new Date('2023-02-20'),
          sexo: 'MACHO',
          raza: 'Siamés',
          obs_importantes: 'Esterilizado, dieta renal',
          propietario_id: prop2.id,
        },
        {
          nombre: 'Nala',
          fecha_nacimiento: new Date('2020-11-10'),
          sexo: 'HEMBRA',
          raza: 'Beagle',
          obs_importantes: 'Sensibilidad estomacal',
          propietario_id: prop3.id,
        },
      ],
    });
  }

  console.log('Seed completado: usuarios, propietarios y mascotas creados.');
}

main()
  .catch((error) => {
    console.error('Error ejecutando seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
