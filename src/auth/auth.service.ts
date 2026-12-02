import { Injectable, UnauthorizedException } from '@nestjs/common'
import bcrypt from 'bcryptjs'
import  jwt from 'jsonwebtoken'
import { PrismaService } from '../prisma/prisma.service.js'
import { RegisterDto } from './dto/register.dto.js'
import { LoginDto } from './dto/login.dto.js'
import { Role } from '../../generated/prisma/enums.js'
import { VeterinarioService } from '../veterinario/veterinario.service.js'


@Injectable()
export class AuthService {
  constructor(private readonly veterinarioService: VeterinarioService) {}

  async register(data: RegisterDto) {
    return this.veterinarioService.create({
      nombre: data.nombre,
      telefono: data.telefono,
      correo: data.correo,
      password: data.password,
      
    })
  }

  async login(data: LoginDto) {
    const user = await this.veterinarioService.findByEmail(data.email);

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas')
    }
    const token = jwt.sign(
      { id: user.id, email: user.correo, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '8h' }
    )
    return { token }
  }
}