import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './pago.entity';
import { RondasService } from '../rondas/rondas.service';
import { UsuariosService } from '../usuarios/usuarios.service';

@Injectable()
export class PagosService {
  constructor(
    @InjectRepository(Pago)
    private repo: Repository<Pago>,
    private rondasService: RondasService,
    private usuariosService: UsuariosService,
  ) {}

  async registrarPago(usuarioId: number, rondaId: number, monto: number): Promise<Pago> {
    const ronda = await this.rondasService.findOne(rondaId);
    if (!ronda) throw new NotFoundException('Ronda no existe');
    const pago = this.repo.create({
      usuarioId,
      rondaId,
      monto,
      fechaPago: new Date(),
      estado: 'pagado',
    });
    return this.repo.save(pago);
  }

  async deudoresPorRonda(rondaId: number): Promise<any[]> {

    return [];
  }

  async pagosPorRonda(rondaId: number): Promise<Pago[]> {
    return this.repo.find({ where: { rondaId }, relations: ['usuario'] });
  }

  async findOne(id: number): Promise<Pago> {
    const pago = await this.repo.findOneBy({ id });
    if (!pago) throw new NotFoundException('Pago no encontrado');
    return pago;
  }
}