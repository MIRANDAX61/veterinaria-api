
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateVeterinarioDto {
  @ApiProperty({
    description: 'Nombre completo del veterinario.',
    example: 'Carlos Mendoza',
    minLength: 2,
    maxLength: 80,
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 80)
  nombre: string;

  @ApiProperty({
    description: 'Número de teléfono del veterinario.',
    example: '71234567',
    minLength: 7,
    maxLength: 15,
  })
  @IsString()
  @IsNotEmpty()
  @Length(7, 15)
  telefono: string;

  @ApiProperty({
    description: 'Correo electrónico del veterinario. Debe ser único en el sistema.',
    example: 'carlos.mendoza@veterinaria.com',
    format: 'email',
  })
  @IsEmail()
  correo: string;

  @ApiProperty({
    description: 'Contraseña para acceder al sistema. Debe contener al menos 8 caracteres.',
    example: 'ClaveSegura123',
    minLength: 8,
    writeOnly: true,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;
}
