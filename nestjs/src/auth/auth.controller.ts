
import {
  Body,
  Controller,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiConflictResponse,
} from '@nestjs/swagger';

import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { CreateVeterinarioDto } from '../veterinario/dto/create-veterinario.dto.js';

import { JwtAuthGuard } from './guard/jwt-auth.guard.js';
import { RolesGuard } from './guard/roles.guard.js';
import { Roles } from './decorators/roles.decorator.js';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Iniciar sesión',
    description:
      'Autentica a un usuario mediante su correo electrónico y contraseña. Si las credenciales son correctas, devuelve un token JWT para acceder a los endpoints protegidos.',
  })
  @ApiOkResponse({
    description: 'Inicio de sesión exitoso. Se devuelve el token JWT.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no cumplen con las validaciones.',
  })
  @ApiUnauthorizedResponse({
    description: 'Correo electrónico o contraseña incorrectos.',
  })
  login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }

  @Post('register')
  @HttpCode(201)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Registrar un nuevo veterinario',
    description:
      'Permite registrar un nuevo veterinario en el sistema. Requiere un token JWT válido perteneciente a un usuario con rol ADMIN.',
  })
  @ApiCreatedResponse({
    description: 'Veterinario registrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no cumplen con las validaciones.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'Solo un administrador puede registrar veterinarios.',
  })
  @ApiConflictResponse({
    description: 'Ya existe un veterinario registrado con ese correo electrónico.',
  })
  register(@Body() data: CreateVeterinarioDto) {
    return this.authService.register(data);
  }
}
