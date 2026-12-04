
import {
  Injectable,
  UnauthorizedException,
  InternalServerErrorException,
} from '@nestjs/common';

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { VeterinarioService } from '../veterinario/veterinario.service.js';
import { CreateVeterinarioDto } from '../veterinario/dto/create-veterinario.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly veterinarioService: VeterinarioService,
  ) {}

  private obtenerSecreto(): string {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new InternalServerErrorException(
        'JWT_SECRET no está configurado',
      );
    }

    return secret;
  }

  async register(data: CreateVeterinarioDto) {
    return this.veterinarioService.create(data);
  }

  async login(data: LoginDto) {
    const veterinario =
      await this.veterinarioService.findByEmail(data.email);

    if (
      !veterinario ||
      !veterinario.password ||
      !(await bcrypt.compare(
        data.password,
        veterinario.password,
      ))
    ) {
      throw new UnauthorizedException(
        'Correo o contraseña incorrectos',
      );
    }

    const token = jwt.sign(
      {
        email: veterinario.correo,
        role: veterinario.role,
      },
      this.obtenerSecreto(),
      {
        subject: String(veterinario.id),
        expiresIn: '8h',
      },
    );

    return {
      access_token: token,
      token_type: 'Bearer',
      expires_in: '8h',
      user: {
        id: veterinario.id,
        nombre: veterinario.nombre,
        correo: veterinario.correo,
        role: veterinario.role,
      },
    };
  }
}
