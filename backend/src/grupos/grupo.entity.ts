import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('grupos')
export class Grupo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column('decimal', { precision: 10, scale: 2 })
  montoAporte: number;

  @Column({ length: 20 })
  frecuencia: string; 

  @Column({ type: 'date' })
  fechaInicio: Date;

  @Column({ default: true })
  activo: boolean;

  @Column({ nullable: true })
  descripcion: string;
}