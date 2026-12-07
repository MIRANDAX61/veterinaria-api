
import {
  IsDateString,
  IsIn,
  IsString,
  Length,
  IsInt,
  IsPositive,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateMascotaDto {
  @ApiProperty({
    description: 'ID del propietario al que pertenece la mascota.',
    example: 1,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  propietario_id: number;

  @ApiProperty({
    description: 'Nombre de la mascota. Debe tener entre 2 y 80 caracteres.',
    example: 'Max',
    minLength: 2,
    maxLength: 80,
  })
  @IsString()
  @Length(2, 80)
  nombre: string;

  @ApiProperty({
    description: 'Fecha de nacimiento de la mascota. Debe utilizar el formato de fecha ISO 8601.',
    example: '2022-03-15',
    format: 'date',
  })
  @IsDateString()
  fecha_nacimiento: string;

  @ApiProperty({
    description: 'Sexo de la mascota.',
    enum: ['MACHO', 'HEMBRA'],
    example: 'MACHO',
  })
  @IsIn(['MACHO', 'HEMBRA'])
  sexo: 'MACHO' | 'HEMBRA';

  @ApiProperty({
    description: 'Raza de la mascota. Debe tener entre 2 y 60 caracteres.',
    example: 'Labrador',
    minLength: 2,
    maxLength: 60,
  })
  @IsString()
  @Length(2, 60)
  raza: string;

  @ApiProperty({
    description: 'Observaciones importantes sobre la mascota.',
    example: 'Sin alergias conocidas. Tiene sus vacunas al día.',
    minLength: 2,
    maxLength: 255,
  })
  @IsString()
  @Length(2, 255)
  obs_importantes: string;
}
