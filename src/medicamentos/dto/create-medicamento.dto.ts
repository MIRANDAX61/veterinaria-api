import { IsDateString, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicamentoDto {
  @ApiProperty({ example: 'Amoxicilina' })
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({ example: '2027-06-30', description: 'Fecha en formato YYYY-MM-DD' })
  @IsDateString()
  fecha_vencimiento!: string;

  @ApiProperty({ example: 'Laboratorios ABC' })
  @IsString()
  @IsNotEmpty()
  marca!: string;

  @ApiProperty({ example: 'LOTE-2026-001' })
  @IsString()
  @IsNotEmpty()
  lote!: string;
}
