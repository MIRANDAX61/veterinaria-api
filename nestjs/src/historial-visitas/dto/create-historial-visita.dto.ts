
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateHistorialVisitaDto {
  @ApiProperty({
    description: 'ID de la mascota correspondiente a la visita.',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  mascota_id: number;

  @ApiProperty({
    description: 'ID del veterinario que atendió la consulta.',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  veterinario_id: number;

  @ApiPropertyOptional({
    description: 'ID de la receta asociada a la visita. Es un campo opcional y puede ser null.',
    example: 1,
    minimum: 1,
    nullable: true,
  })
  @IsOptional()
  @IsInt()
  @IsPositive()
  receta_id?: number | null;

  @ApiProperty({
    description: 'Fecha en la que se realizó la visita. Formato ISO 8601.',
    example: '2026-12-04',
    format: 'date',
  })
  @IsDateString()
  fecha: string;

  @ApiProperty({
    description: 'Motivo por el cual la mascota acudió a consulta.',
    example: 'Pérdida de apetito y decaimiento.',
    minLength: 3,
    maxLength: 500,
  })
  @IsString()
  @Length(3, 500)
  motivo: string;

  @ApiProperty({
    description: 'Diagnóstico realizado por el veterinario.',
    example: 'Gastroenteritis leve.',
    minLength: 3,
    maxLength: 1000,
  })
  @IsString()
  @Length(3, 1000)
  diagnostico: string;

  @ApiProperty({
    description: 'Tratamiento o indicaciones recomendadas para la mascota.',
    example: 'Administrar medicación indicada y mantener dieta blanda durante 5 días.',
    minLength: 3,
    maxLength: 1000,
  })
  @IsString()
  @Length(3, 1000)
  tratamiento: string;
}
