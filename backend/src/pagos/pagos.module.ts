import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagosService } from './pagos.service';
import { PagosController } from './pagos.controller';
import { Pago } from './pago.entity';
import { RondasModule } from '../rondas/rondas.module';
import { UsuariosModule } from '../usuarios/usuarios.module'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Pago]),
    RondasModule,
    UsuariosModule, 
  ],
  controllers: [PagosController],
  providers: [PagosService],
  exports: [PagosService],
})
export class PagosModule {}