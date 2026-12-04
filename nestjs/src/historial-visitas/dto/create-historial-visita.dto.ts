
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';

export class CreateHistorialVisitaDto {
  @IsInt()
  @IsPositive()
  mascota_id: number;

  @IsInt()
  @IsPositive()
  veterinario_id: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  receta_id?: number | null;

  @IsDateString()
  fecha: string;

  @IsString()
  @Length(3, 500)
  motivo: string;

  @IsString()
  @Length(3, 1000)
  diagnostico: string;

  @IsString()
  @Length(3, 1000)
  tratamiento: string;
}
