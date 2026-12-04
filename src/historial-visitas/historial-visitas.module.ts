
import { Module } from '@nestjs/common';

import { HistorialVisitasService } from './historial-visitas.service.js';
import { HistorialVisitasController } from './historial-visitas.controller.js';

@Module({
  controllers: [HistorialVisitasController],
  providers: [HistorialVisitasService],
})
export class HistorialVisitasModule {}
