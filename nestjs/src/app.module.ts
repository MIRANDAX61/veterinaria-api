import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { MedicamentosModule } from './medicamentos/medicamentos.module.js';
import { RecetasModule } from './recetas/recetas.module.js';
import { PropietariosModule } from './propietarios/propietarios.module.js';
import { MascotasModule } from './mascotas/mascotas.module.js';
import { VeterinarioModule } from './veterinario/veterinario.module.js';
import { AuthModule } from './auth/auth.module.js';
import { HistorialVisitasModule } from './historial-visitas/historial-visitas.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'api-veterinaria-nestjs',
    }),
    PrismaModule,
    MedicamentosModule,
    RecetasModule,
    PropietariosModule,
    MascotasModule, 
    VeterinarioModule,
    AuthModule,
    HistorialVisitasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
