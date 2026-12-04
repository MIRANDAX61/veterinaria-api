
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class CreateVeterinarioDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 80)
  nombre: string;

  @IsString()
  @IsNotEmpty()
  @Length(7, 15)
  telefono: string;

  @IsEmail()
  correo: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;
}
