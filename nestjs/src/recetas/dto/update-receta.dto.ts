
import { PartialType } from '@nestjs/swagger';
import { CreateRecetaDto } from './create-receta.dto.js';

export class UpdateRecetaDto extends PartialType(
  CreateRecetaDto,
) {}
