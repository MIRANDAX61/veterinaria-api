
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateHistorialVisitaDto {
  @ApiProperty({
    description: 'ID de la mascota que recibe la atención veterinaria',
    example: 1,
  })
  @IsInt()
  @IsPositive()
  mascota_id!: number;

  @ApiProperty({
    description: 'ID del veterinario que realiza la consulta',
    example: 1,
  })
  @IsInt()
  @IsPositive()
  veterinario_id!: number;

  @ApiPropertyOptional({
    description: 'ID de la receta asociada a la visita, si existe',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  @IsPositive()
  receta_id?: number;

  @ApiProperty({
    description: 'Fecha de la visita veterinaria',
    example: '2026-12-04',
  })
  @IsDateString()
  fecha!: string;

  @ApiProperty({
    description: 'Motivo por el cual se realiza la consulta',
    example: 'La mascota presenta falta de apetito',
  })
  @IsString()
  @IsNotEmpty()
  motivo!: string;

  @ApiProperty({
    description: 'Diagnóstico realizado por el veterinario',
    example: 'Gastritis leve',
  })
  @IsString()
  @IsNotEmpty()
  diagnostico!: string;

  @ApiProperty({
    description: 'Tratamiento indicado para la mascota',
    example: 'Dieta blanda y seguimiento veterinario',
  })
  @IsString()
  @IsNotEmpty()
  tratamiento!: string;
}
