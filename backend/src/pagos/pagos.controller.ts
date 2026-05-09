import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { Pago } from './pago.entity';

@Controller('pagos')
export class PagosController {
  constructor(private readonly service: PagosService) {}

  @Post()
  crearPago(@Body() body: { usuarioId: number; rondaId: number; monto: number }): Promise<Pago> {
    return this.service.registrarPago(body.usuarioId, body.rondaId, body.monto);
  }

  @Get('deudores/:rondaId')
  deudores(@Param('rondaId', ParseIntPipe) rondaId: number): Promise<any[]> {
    return this.service.deudoresPorRonda(rondaId);
  }

  @Get('ronda/:rondaId')
  pagosPorRonda(@Param('rondaId', ParseIntPipe) rondaId: number): Promise<Pago[]> {
    return this.service.pagosPorRonda(rondaId);
  }
}