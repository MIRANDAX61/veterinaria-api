import {
  IsDateString,
  IsIn,
  IsString,
  Length,
  IsInt,
  IsPositive,
} from 'class-validator';

export class CreateMascotaDto {
  @IsInt()
  @IsPositive()
  propietario_id: number;

  @IsString()
  @Length(2, 80)
  nombre: string;

  @IsDateString()
  fecha_nacimiento: string;

  @IsIn(['MACHO', 'HEMBRA'])
  sexo: 'MACHO' | 'HEMBRA';

  @IsString()
  @Length(2, 60)
  raza: string;

  @IsString()
  @Length(2, 255)
  obs_importantes: string;
}