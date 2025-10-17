import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notificacion } from './entities/notifications.entity';

@Injectable()
export class NotificacionesService {
  constructor(
    @InjectRepository(Notificacion)
    private readonly notificacionRepository: Repository<Notificacion>,
  ) {}

  async crearNotificacion(crearNotificacionDto: any) {
    const notificacion = this.notificacionRepository.create(
      crearNotificacionDto,
    );
    return await this.notificacionRepository.save(notificacion);
  }

  async obtenerPorUsuario(usuarioId: number) {
    return await this.notificacionRepository.find({
      where: { usuario_id: usuarioId },
      relations: ['usuario', 'actividad', 'documento', 'rol', 'enviador'],
      order: { fecha_envio: 'DESC' },
    });
  }

  async obtenerNoLeidas(usuarioId: number) {
    return await this.notificacionRepository.find({
      where: { usuario_id: usuarioId, leida: false },
      relations: ['usuario', 'actividad', 'documento'],
      order: { fecha_envio: 'DESC' },
    });
  }

  async obtenerConAccionRequerida(usuarioId: number) {
    return await this.notificacionRepository.find({
      where: { usuario_id: usuarioId, accion_requerida: true },
      relations: ['usuario', 'actividad'],
    });
  }

  async marcarComoLeida(notificacionId: number) {
    const notificacion = await this.notificacionRepository.findOne({
      where: { id: notificacionId },
    });

    if (!notificacion) {
      throw new NotFoundException('Notificación no encontrada');
    }

    notificacion.leida = true;
    notificacion.fecha_leida = new Date();
    return await this.notificacionRepository.save(notificacion);
  }

  async marcarTodasComoLeidas(usuarioId: number) {
    await this.notificacionRepository.update(
      { usuario_id: usuarioId, leida: false },
      { leida: true, fecha_leida: new Date() },
    );

    return { mensaje: 'Todas las notificaciones han sido marcadas como leídas' };
  }

  async eliminar(notificacionId: number) {
    const resultado = await this.notificacionRepository.delete(
      notificacionId,
    );

    if (resultado.affected === 0) {
      throw new NotFoundException('Notificación no encontrada');
    }

    return { mensaje: 'Notificación eliminada' };
  }

  async obtenerPorTipo(usuarioId: number, tipo: string) {
    return await this.notificacionRepository.find({
      where: { usuario_id: usuarioId, tipo },
      relations: ['usuario', 'actividad', 'documento'],
      order: { fecha_envio: 'DESC' },
    });
  }

  async obtenerInvitacionesPendientes(usuarioId: number) {
    return await this.notificacionRepository.find({
      where: {
        usuario_id: usuarioId,
        tipo: 'INVITACION',
        accion_requerida: true,
      },
      relations: ['actividad', 'usuario'],
    });
  }

  async crearNotificacionInvitacion(
    usuarioId: number,
    actividadId: number,
    creadoPor: number,
  ) {
    const notificacion = this.notificacionRepository.create({
      titulo: 'Nueva invitación',
      mensaje: 'Has sido invitado a una actividad',
      tipo: 'INVITACION',
      usuario_id: usuarioId,
      actividad_id: actividadId,
      enviado_por: creadoPor,
      accion_requerida: true,
    });

    return await this.notificacionRepository.save(notificacion);
  }

  async crearNotificacionRecordatorio(
    usuarioId: number,
    actividadId: number,
  ) {
    const notificacion = this.notificacionRepository.create({
      titulo: 'Recordatorio de actividad',
      mensaje: 'Tienes una actividad próxima',
      tipo: 'RECORDATORIO',
      usuario_id: usuarioId,
      actividad_id: actividadId,
    });

    return await this.notificacionRepository.save(notificacion);
  }

  async crearNotificacionDocumentoCompartido(
    usuarioId: number,
    documentoId: number,
    compartidoPor: number,
  ) {
    const notificacion = this.notificacionRepository.create({
      titulo: 'Documento compartido',
      mensaje: 'Han compartido un documento contigo',
      tipo: 'DOCUMENTO_COMPARTIDO',
      usuario_id: usuarioId,
      documento_id: documentoId,
      enviado_por: compartidoPor,
    });

    return await this.notificacionRepository.save(notificacion);
  }

  async crearNotificacionActividadActualizada(
    usuarioId: number,
    actividadId: number,
  ) {
    const notificacion = this.notificacionRepository.create({
      titulo: 'Actividad actualizada',
      mensaje: 'Una actividad ha sido actualizada',
      tipo: 'ACTIVIDAD_ACTUALIZADA',
      usuario_id: usuarioId,
      actividad_id: actividadId,
    });

    return await this.notificacionRepository.save(notificacion);
  }

  async crearNotificacionRolAsignado(usuarioId: number, rolId: number) {
    const notificacion = this.notificacionRepository.create({
      titulo: 'Nuevo rol asignado',
      mensaje: 'Se te ha asignado un nuevo rol en el sistema',
      tipo: 'ROL_ASIGNADO',
      usuario_id: usuarioId,
      rol_id: rolId,
      accion_requerida: false,
    });

    return await this.notificacionRepository.save(notificacion);
  }
}
