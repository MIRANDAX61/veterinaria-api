import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { VeterinarioService } from './veterinario.service.js';
import { CreateVeterinarioDto } from './dto/create-veterinario.dto.js';
import { UpdateVeterinarioDto } from './dto/update-veterinario.dto.js';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('veterinarios')
export class VeterinarioController {
  constructor(
    private readonly veterinarioService: VeterinarioService,
  ) {}

  @Post()
  create(@Body() data: CreateVeterinarioDto) {
    return this.veterinarioService.create(data);
  }

  @Get()
  findAll() {
    return this.veterinarioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.veterinarioService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateVeterinarioDto,
  ) {
    return this.veterinarioService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.veterinarioService.remove(id);
  }
}