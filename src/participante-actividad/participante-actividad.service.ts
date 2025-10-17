import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ParticipanteActividad } from './entities/participante-actividad.entity';

@Injectable()
export class ParticipanteActividadService {
  constructor(
    @InjectRepository(ParticipanteActividad)
    private readonly participanteRepository: Repository<ParticipanteActividad>,
  ) {}

  async findByActividad(actividadId: number) {
    const participantes = await this.participanteRepository.find({
      where: { actividad_id: actividadId },
      relations: ['usuario', 'actividad'],
    });
    if (!participantes.length) {
      throw new NotFoundException('No hay participantes en esta actividad');
    }
    return participantes;
  }

  async findByUsuario(usuarioId: number) {
    const participantes = await this.participanteRepository.find({
      where: { usuario_id: usuarioId },
      relations: ['actividad', 'usuario'],
    });
    return participantes;
  }

  async invitarParticipante(
    actividadId: number,
    usuarioId: number,
    invitadoPor: number,
    permisos: any,
  ) {
    const existe = await this.participanteRepository.findOne({
      where: { actividad_id: actividadId, usuario_id: usuarioId },
    });

    if (existe) {
      throw new ConflictException('El usuario ya está en esta actividad');
    }

    const participante = this.participanteRepository.create({
      actividad_id: actividadId,
      usuario_id: usuarioId,
      invitado_por: invitadoPor,
      rol_actividad: 'PARTICIPANTE',
      estado_invitacion: 'PENDIENTE',
      puede_editar: permisos?.editar || false,
      puede_invitar: permisos?.invitar || false,
      puede_ver_documentos: permisos?.ver_doc !== false,
      puede_subir_documentos: permisos?.subir_doc || false,
      puede_eliminar: permisos?.eliminar || false,
    });

    return await this.participanteRepository.save(participante);
  }

  async aceptarInvitacion(participanteId: number) {
    const participante = await this.participanteRepository.findOne({
      where: { id: participanteId },
    });

    if (!participante) {
      throw new NotFoundException('Invitación no encontrada');
    }

    participante.estado_invitacion = 'ACEPTADA';
    participante.fecha_respuesta = new Date();

    return await this.participanteRepository.save(participante);
  }

  async rechazarInvitacion(participanteId: number) {
    const participante = await this.participanteRepository.findOne({
      where: { id: participanteId },
    });

    if (!participante) {
      throw new NotFoundException('Invitación no encontrada');
    }

    participante.estado_invitacion = 'RECHAZADA';
    participante.fecha_respuesta = new Date();

    return await this.participanteRepository.save(participante);
  }

  async actualizarPermisos(participanteId: number, permisos: any) {
    await this.participanteRepository.update(participanteId, {
      puede_editar: permisos.editar,
      puede_invitar: permisos.invitar,
      puede_ver_documentos: permisos.ver_doc,
      puede_subir_documentos: permisos.subir_doc,
      puede_eliminar: permisos.eliminar,
    });

    return await this.participanteRepository.findOne({
      where: { id: participanteId },
      relations: ['usuario', 'actividad'],
    });
  }

  async eliminarParticipante(participanteId: number) {
    const resultado = await this.participanteRepository.delete(participanteId);
    if (resultado.affected === 0) {
      throw new NotFoundException('Participante no encontrado');
    }
    return { mensaje: 'Participante eliminado correctamente' };
  }
}

