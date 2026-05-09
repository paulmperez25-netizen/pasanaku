import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Grupo } from '../grupos/grupo.entity';
import { Usuario } from '../usuarios/usuario.entity';

@Entity('rondas')
export class Ronda {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Grupo)
  @JoinColumn({ name: 'grupoId' })
  grupo: Grupo;
  @Column()
  grupoId: number;

  @Column()
  rondaNumero: number;

  @Column({ type: 'date' })
  fecha: Date;

  @ManyToOne(() => Usuario, { nullable: true })
  @JoinColumn({ name: 'usuarioRecibeId' })
  usuarioRecibe: Usuario;
  @Column({ nullable: true })
  usuarioRecibeId: number;

  @Column({ default: 'pendiente' })
  estado: string;
}