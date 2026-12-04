import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Ana García' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ example: 'ana@veterinaria.com' })
  @IsEmail()
  correo: string;

  @ApiProperty({ example: '123456', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional({
    enum: ['ADMIN', 'RECEPCIONISTA', 'VETERINARIO'],
    default: 'RECEPCIONISTA',
  })
  @IsOptional()
  @IsIn(['ADMIN', 'RECEPCIONISTA', 'VETERINARIO'])
  role?: 'ADMIN' | 'RECEPCIONISTA' | 'VETERINARIO';
}
