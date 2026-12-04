import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePropietarioDto {
  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre completo del propietario' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiPropertyOptional({ example: '987654321', description: 'Teléfono de contacto' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  telefono?: string;

  @ApiPropertyOptional({ example: 'juan.perez@correo.com', description: 'Correo electrónico único' })
  @IsOptional()
  @IsEmail()
  correo?: string;
}
