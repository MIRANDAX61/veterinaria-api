import { IsDateString, IsIn, IsString, Length } from 'class-validator';

export class CreateMascotaDto {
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