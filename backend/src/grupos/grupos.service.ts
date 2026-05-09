import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grupo } from './grupo.entity';

@Injectable()
export class GruposService {
  constructor(
    @InjectRepository(Grupo)
    private repo: Repository<Grupo>,
  ) {}

  findAll(): Promise<Grupo[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Grupo> {
    const grupo = await this.repo.findOneBy({ id });
    if (!grupo) throw new NotFoundException('Grupo no encontrado');
    return grupo;
  }

  async create(data: Partial<Grupo>): Promise<Grupo> {
    const nuevo = this.repo.create(data);
    return this.repo.save(nuevo);
  }

  async update(id: number, data: Partial<Grupo>): Promise<Grupo> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}