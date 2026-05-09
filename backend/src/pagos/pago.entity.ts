import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Ronda } from '../rondas/ronda.entity';

@Entity('pagos')
export class Pago {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
  @Column()
  usuarioId: number;

  @ManyToOne(() => Ronda)
  @JoinColumn({ name: 'rondaId' })
  ronda: Ronda;
  @Column()
  rondaId: number;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column({ type: 'date' })
  fechaPago: Date;

  @Column({ default: 'pagado' })
  estado: string;
}