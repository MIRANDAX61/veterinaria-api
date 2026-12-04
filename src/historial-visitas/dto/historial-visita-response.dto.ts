import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HistorialVisitaResponseDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ example: 1 })
  mascota_id!: number;

  @ApiProperty({ example: 1 })
  veterinario_id!: number;

  @ApiPropertyOptional({ example: 1, nullable: true })
  receta_id!: number | null;

  @ApiProperty({ example: '2026-12-04', type: String })
  fecha!: string;

  @ApiProperty({ example: 'La mascota presenta falta de apetito' })
  motivo!: string;

  @ApiProperty({ example: 'Gastritis leve' })
  diagnostico!: string;

  @ApiProperty({ example: 'Dieta blanda y seguimiento veterinario' })
  tratamiento!: string;
}
