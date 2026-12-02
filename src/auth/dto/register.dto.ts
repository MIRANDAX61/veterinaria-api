import { ApiProperty, ApiPropertyOptional} from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional,IsEnum} from 'class-validator';


export class RegisterDto {
  @ApiProperty({ example: 'Maria' })
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({ example: '1245135561', minLength: 10 })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  telefono!: string;
  
    @ApiProperty({ example: 'examplefunval@gmail.com' })
  @IsEmail()
  correo!: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string;

  
}