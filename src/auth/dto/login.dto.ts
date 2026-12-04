import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength} from 'class-validator';


export class LoginDto {
    @ApiProperty({ example: 'examplefunval@gmail.com' })
      @IsEmail()
      correo!: string;
    
      @ApiProperty({ example: 'password123' })
      @IsString()
      @IsNotEmpty()
      @MinLength(6)
      password!: string;
}