import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async register(data: RegisterDto) {
    const passwordHash = await bcrypt.hash(data.password, 10);
    return this.prisma.usuario.create({
      data: {
        nombre: data.nombre,
        correo: data.correo,
        password: passwordHash,
        role: data.role ?? 'RECEPCIONISTA',
      },
      select: { id: true, nombre: true, correo: true, role: true },
    });
  }

  async login(data: LoginDto) {
    const user = await this.prisma.usuario.findUnique({
      where: { correo: data.correo },
    });
    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const token = jwt.sign(
      { id: user.id, correo: user.correo, role: user.role },
      this.configService.getOrThrow<string>('JWT_SECRET'),
      { expiresIn: '8h' },
    );
    return { token };
  }
}
