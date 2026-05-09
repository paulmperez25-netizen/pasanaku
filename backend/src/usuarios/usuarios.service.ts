import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private repo: Repository<Usuario>,
  ) {}

  findAll(): Promise<Usuario[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.repo.findOneBy({ id });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');
    return usuario;
  }

  async create(data: Partial<Usuario>): Promise<Usuario> {
    try {
      const nuevo = this.repo.create(data);
      return await this.repo.save(nuevo);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY')
        throw new ConflictException(`El email ${data.email} ya existe`);
      throw error;
    }
  }

  async update(id: number, data: Partial<Usuario>): Promise<Usuario> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}