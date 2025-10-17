import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParticipanteActividad } from './entities/participante-actividad.entity';
import { ParticipanteActividadController } from './participante-actividad.controller';
import { ParticipanteActividadService } from './participante-actividad.service';

@Module({
  imports: [TypeOrmModule.forFeature([ParticipanteActividad])],
  controllers: [ParticipanteActividadController],
  providers: [ParticipanteActividadService],
  exports: [ParticipanteActividadService],
})
export class ParticipanteActividadModule {}

