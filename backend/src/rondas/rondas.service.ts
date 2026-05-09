import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ronda } from './ronda.entity';
import { GruposService } from '../grupos/grupos.service';

@Injectable()
export class RondasService {
  constructor(
    @InjectRepository(Ronda)
    private repo: Repository<Ronda>,
    private gruposService: GruposService,
  ) {}

  async generarRondas(grupoId: number, miembrosIds: number[]): Promise<Ronda[]> {
    const grupo = await this.gruposService.findOne(grupoId);
    if (!grupo) throw new NotFoundException('Grupo no encontrado');


    const orden = [...miembrosIds];
    for (let i = orden.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [orden[i], orden[j]] = [orden[j], orden[i]];
    }

    const rondas: Ronda[] = [];
    let fechaActual = new Date(grupo.fechaInicio);
    for (let i = 0; i < miembrosIds.length; i++) {
      const ronda = this.repo.create({
        grupoId,
        rondaNumero: i + 1,
        fecha: new Date(fechaActual),
        usuarioRecibeId: orden[i],
        estado: 'pendiente',
      });
      rondas.push(ronda);
     
      switch (grupo.frecuencia) {
        case 'diario':   fechaActual.setDate(fechaActual.getDate() + 1); break;
        case 'semanal':  fechaActual.setDate(fechaActual.getDate() + 7); break;
        case 'quincenal': fechaActual.setDate(fechaActual.getDate() + 15); break;
        case 'mensual':  fechaActual.setMonth(fechaActual.getMonth() + 1); break;
      }
    }
    return this.repo.save(rondas);
  }

  findAll(): Promise<Ronda[]> {
    return this.repo.find({ relations: ['grupo', 'usuarioRecibe'] });
  }

  findByGrupo(grupoId: number): Promise<Ronda[]> {
    return this.repo.find({ where: { grupoId }, relations: ['usuarioRecibe'] });
  }

  async realizarRonda(id: number): Promise<Ronda> {
    const ronda = await this.repo.findOneBy({ id });
    if (!ronda) throw new NotFoundException();
    ronda.estado = 'realizada';
    return this.repo.save(ronda);
  }

  async asignarReceptor(id: number, usuarioId: number): Promise<Ronda> {
    const ronda = await this.repo.findOneBy({ id });
    if (!ronda) throw new NotFoundException();
    ronda.usuarioRecibeId = usuarioId;
    return this.repo.save(ronda);
  }
  async findOne(id: number): Promise<Ronda> {
  const ronda = await this.repo.findOne({ where: { id }, relations: ['grupo', 'usuarioRecibe'] });
  if (!ronda) throw new Error('Ronda no encontrada');
  return ronda;
}
}