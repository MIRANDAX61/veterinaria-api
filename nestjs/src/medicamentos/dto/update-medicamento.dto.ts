
import { PartialType } from '@nestjs/swagger';
import { CreateMedicamentoDto } from './create-medicamento.dto.js';

export class UpdateMedicamentoDto extends PartialType(
  CreateMedicamentoDto,
) {}
