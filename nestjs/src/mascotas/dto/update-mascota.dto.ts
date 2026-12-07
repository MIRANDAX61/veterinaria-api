
import { PartialType } from '@nestjs/swagger';
import { CreateMascotaDto } from './create-mascota.dto.js';

export class UpdateMascotaDto extends PartialType(CreateMascotaDto) {}
