import { Module } from '@nestjs/common';
import { PropietariosService } from './propietarios.service.js';
import { PropietariosController } from './propietarios.controller.js';

@Module({
  controllers: [PropietariosController],
  providers: [PropietariosService],
})
export class PropietariosModule {}
