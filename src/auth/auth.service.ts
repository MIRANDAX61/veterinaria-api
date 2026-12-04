import { Injectable, UnauthorizedException } from '@nestjs/common'
import bcrypt from 'bcryptjs'
import  jwt from 'jsonwebtoken'
import { RegisterDto } from './dto/register.dto.js'
import { LoginDto } from './dto/login.dto.js'
import { VeterinarioService } from '../veterinario/veterinario.service.js'


@Injectable()
export class AuthService {
  constructor(private readonly veterinarioService: VeterinarioService) {}
   
  async onModuleInit() {
    const adminEmail = 'admin@veterinaria.com';
    const existeAdmin = await this.veterinarioService.findByEmail(adminEmail);

    if (!existeAdmin) {
      await this.veterinarioService.create({
        nombre: 'Admin Principal',
        telefono: '3001234567',
        correo: adminEmail,
        password: 'Admin12345',
        role: 'ADMIN',
      });
      console.log('✅ ADMIN creado automáticamente:', adminEmail);
    }
  }

  async register(data: RegisterDto) {
    return this.veterinarioService.create({
      nombre: data.nombre,
      telefono: data.telefono,
      correo: data.correo,
      password: data.password,
      
    })
  }

  async login(data: LoginDto) {
    const user = await this.veterinarioService.findByEmail(data.correo);

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas')
    }
    const token = jwt.sign(
      { id: user.id, correo: user.correo, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '8h' }
    )
    return { token }
  }
}