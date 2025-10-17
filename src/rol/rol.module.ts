import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rol } from './entities/rol.entity';
import { ActividadRolPermitido } from './entities/actividad-rol-permitido.entity';
import { DocumentoRolPermitido } from './entities/documento-rol-permitido.entity';
import { RolController } from './rol.controller';
import { RolService } from './rol.service';
import { ActividadRolPermitidoService } from './actividad-rol-permitido.service';
import { DocumentoRolPermitidoService } from './documento-rol-permitido.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Rol,
      ActividadRolPermitido,
      DocumentoRolPermitido,
    ]),
  ],
  controllers: [RolController],
  providers: [
    RolService,
    ActividadRolPermitidoService,
    DocumentoRolPermitidoService,
  ],
  exports: [
    RolService,
    ActividadRolPermitidoService,
    DocumentoRolPermitidoService,
  ],
})
export class RolModule {}

