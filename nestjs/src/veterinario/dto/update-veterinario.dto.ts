import { PartialType } from '@nestjs/swagger';
import { CreateVeterinarioDto } from './create-veterinario.dto.js';

export class UpdateVeterinarioDto extends PartialType(
  CreateVeterinarioDto,
) {}