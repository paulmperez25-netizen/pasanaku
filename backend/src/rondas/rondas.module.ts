import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RondasService } from './rondas.service';
import { RondasController } from './rondas.controller';
import { Ronda } from './ronda.entity';
import { GruposModule } from '../grupos/grupos.module'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Ronda]),
    GruposModule, 
  ],
  controllers: [RondasController],
  providers: [RondasService],
  exports: [RondasService],
})
export class RondasModule {}