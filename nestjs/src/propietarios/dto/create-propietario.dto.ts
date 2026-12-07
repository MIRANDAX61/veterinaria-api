
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreatePropietarioDto {
  @ApiProperty({
    description: 'Nombre completo del propietario de la mascota.',
    example: 'Juan Pérez',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiPropertyOptional({
    description: 'Número de teléfono de contacto del propietario.',
    example: '71234567',
  })
  @IsOptional()
  @IsString()
  telefono?: string;

  @ApiPropertyOptional({
    description: 'Correo electrónico de contacto del propietario.',
    example: 'juan.perez@gmail.com',
    format: 'email',
  })
  @IsOptional()
  @IsEmail()
  correo?: string;
}
