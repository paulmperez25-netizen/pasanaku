import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module';
import { GruposModule } from './grupos/grupos.module';
import { RondasModule } from './rondas/rondas.module';
import { PagosModule } from './pagos/pagos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'pasanaku',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsuariosModule,
    GruposModule,
    RondasModule,
    PagosModule,
  ],
})
export class AppModule {}