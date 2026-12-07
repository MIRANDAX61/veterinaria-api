import { PartialType } from '@nestjs/swagger';
import { CreateHistorialVisitaDto } from './create-historial-visita.dto.js';

export class UpdateHistorialVisitaDto extends PartialType(
  CreateHistorialVisitaDto,
) {}