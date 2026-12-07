
import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  Matches,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicamentoDto {
  @ApiProperty({
    description: 'Nombre del medicamento.',
    example: 'Amoxicilina 500 mg',
  })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({
    description: 'Fecha de vencimiento del medicamento. Formato requerido: YYYY-MM-DD.',
    example: '2027-12-31',
    pattern: '^\\d{4}-\\d{2}-\\d{2}$',
  })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'La fecha debe tener el formato YYYY-MM-DD',
  })
  fecha_vencimiento!: string;

  @ApiProperty({
    description: 'Marca comercial o fabricante del medicamento.',
    example: 'Bayer',
  })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  marca!: string;

  @ApiProperty({
    description: 'Número o código de lote del medicamento.',
    example: 'LOT-2026-001',
  })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  lote!: string;
}
