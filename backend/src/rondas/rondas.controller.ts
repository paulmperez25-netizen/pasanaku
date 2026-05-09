import { Controller, Get, Post, Put, Body, Param, ParseIntPipe } from '@nestjs/common';
import { RondasService } from './rondas.service';
import { Ronda } from './ronda.entity';

@Controller('rondas')
export class RondasController {
  constructor(private readonly service: RondasService) {}

  @Get()
  findAll(): Promise<Ronda[]> {
    return this.service.findAll();
  }

  @Get('grupo/:grupoId')
  findByGrupo(@Param('grupoId', ParseIntPipe) grupoId: number): Promise<Ronda[]> {
    return this.service.findByGrupo(grupoId);
  }

  @Post('generar')
  generar(@Body() body: { grupoId: number; miembrosIds: number[] }): Promise<Ronda[]> {
    return this.service.generarRondas(body.grupoId, body.miembrosIds);
  }

  @Put(':id/realizar')
  realizar(@Param('id', ParseIntPipe) id: number): Promise<Ronda> {
    return this.service.realizarRonda(id);
  }

  @Put(':id/receptor')
  asignarReceptor(@Param('id', ParseIntPipe) id: number, @Body('usuarioId') usuarioId: number): Promise<Ronda> {
    return this.service.asignarReceptor(id, usuarioId);
  }
}