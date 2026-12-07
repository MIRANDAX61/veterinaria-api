
import { Type } from 'class-transformer';

import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class RecetaMedicamentoDto {
  @ApiProperty({
    description: 'ID del medicamento que se incluirá en la receta.',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  medicamento_id!: number;

  @ApiProperty({
    description: 'Dosis indicada para el medicamento.',
    example: '500 mg',
  })
  @IsString()
  @IsNotEmpty()
  dosis!: string;

  @ApiProperty({
    description: 'Frecuencia con la que debe administrarse el medicamento.',
    example: 'Cada 8 horas',
  })
  @IsString()
  @IsNotEmpty()
  frecuencia!: string;

  @ApiProperty({
    description: 'Duración del tratamiento indicado.',
    example: '7 días',
  })
  @IsString()
  @IsNotEmpty()
  duracion!: string;
}

export class CreateRecetaDto {
  @ApiProperty({
    description: 'ID de la mascota a la que corresponde la receta.',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  mascota_id!: number;

  @ApiProperty({
    description:
      'Lista de medicamentos incluidos en la receta, con sus respectivas indicaciones.',
    type: [RecetaMedicamentoDto],
    example: [
      {
        medicamento_id: 1,
        dosis: '500 mg',
        frecuencia: 'Cada 8 horas',
        duracion: '7 días',
      },
      {
        medicamento_id: 2,
        dosis: '1 comprimido',
        frecuencia: 'Cada 24 horas',
        duracion: '5 días',
      },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RecetaMedicamentoDto)
  medicamentos!: RecetaMedicamentoDto[];
}
