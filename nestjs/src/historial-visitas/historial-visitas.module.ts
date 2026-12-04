import { Module } from '@nestjs/common';

import { HistorialVisitasController } from './historial-visitas.controller.js';
import { HistorialVisitasService } from './historial-visitas.service.js';

@Module({
  controllers: [HistorialVisitasController],
  providers: [HistorialVisitasService],
})
export class HistorialVisitasModule {}