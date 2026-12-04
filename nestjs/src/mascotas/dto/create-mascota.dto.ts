import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';

export class CreateMascotaDto {
  @ApiProperty({ example: 'Firulais', minLength: 2, maxLength: 80 })
  @IsString()
  @Length(2, 80)
  nombre: string;

  @ApiProperty({ example: '2022-05-14', description: 'Fecha de nacimiento (YYYY-MM-DD)' })
  @IsDateString()
  fecha_nacimiento: string;

  @ApiProperty({ enum: ['MACHO', 'HEMBRA'], example: 'MACHO' })
  @IsIn(['MACHO', 'HEMBRA'])
  sexo: 'MACHO' | 'HEMBRA';

  @ApiProperty({ example: 'Labrador', minLength: 2, maxLength: 60 })
  @IsString()
  @Length(2, 60)
  raza: string;

  @ApiProperty({ example: 'Alérgico a la penicilina', minLength: 2, maxLength: 255 })
  @IsString()
  @Length(2, 255)
  obs_importantes: string;

  @ApiPropertyOptional({ example: 1, description: 'ID del propietario asociado' })
  @IsOptional()
  @IsInt()
  @IsPositive()
  propietario_id?: number;
}
