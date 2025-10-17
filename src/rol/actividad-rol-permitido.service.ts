import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActividadRolPermitido } from './entities/actividad-rol-permitido.entity';

@Injectable()
export class ActividadRolPermitidoService {
  constructor(
    @InjectRepository(ActividadRolPermitido)
    private readonly actividadRolRepository: Repository<ActividadRolPermitido>,
  ) {}

  async asignarRol(actividadId: number, rolId: number) {
    const existe = await this.actividadRolRepository.findOne({
      where: { actividad_id: actividadId, rol_id: rolId },
    });

    if (existe) {
      throw new ConflictException('Este rol ya está asignado a la actividad');
    }

    const asignacion = this.actividadRolRepository.create({
      actividad_id: actividadId,
      rol_id: rolId,
    });

    return await this.actividadRolRepository.save(asignacion);
  }

  async obtenerRolesPorActividad(actividadId: number) {
    const roles = await this.actividadRolRepository.find({
      where: { actividad_id: actividadId },
      relations: ['rol', 'actividad'],
    });

    if (!roles.length) {
      throw new NotFoundException(
        'No hay roles asignados a esta actividad',
      );
    }

    return roles;
  }

  async verificarRol(actividadId: number, rolId: number): Promise<boolean> {
    const existe = await this.actividadRolRepository.findOne({
      where: { actividad_id: actividadId, rol_id: rolId },
    });

    return !!existe;
  }

  async eliminarRol(actividadRolId: number) {
    const resultado = await this.actividadRolRepository.delete(
      actividadRolId,
    );

    if (resultado.affected === 0) {
      throw new NotFoundException('Asignación no encontrada');
    }

    return { mensaje: 'Rol eliminado de la actividad' };
  }
}
