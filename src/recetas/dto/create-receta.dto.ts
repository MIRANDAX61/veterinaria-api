import {
  IsInt,
  IsPositive,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRecetaDto {
  @ApiProperty({
    description: 'ID de la mascota a la que pertenece la receta',
    example: 1,
  })
  @IsInt()
  @IsPositive()
  mascota_id!: number;

  @ApiProperty({
    description: 'ID del medicamento indicado en la receta',
    example: 1,
  })
  @IsInt()
  @IsPositive()
  medicamento_id!: number;
}
