import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { VeterinarioModule } from '../veterinario/veterinario.module.js';

@Module({
  controllers: [AuthController],
  imports: [VeterinarioModule],
  providers: [AuthService]
})
export class AuthModule {}
