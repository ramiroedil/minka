import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Actividad } from './entities/activity.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateActivityDto } from './dto/create-activity.dto';

@Injectable()
export class ActivityService {
  constructor(
    @InjectRepository(Actividad)
    private readonly activityRepository: Repository<Actividad>,
  ) {}

  async getAll() {
    const all = await this.activityRepository.find({
      order: { id: 'ASC' },
      relations: ['creador', 'participantes', 'documentos'],
    });
    if (!all || all.length === 0) {
      throw new NotFoundException('No hay actividades');
    }
    return all;
  }

  async getAllPendiente() {
    const all = await this.activityRepository.find({
      where: { estado: 'PENDIENTE' },
      order: { id: 'ASC' },
      relations: ['creador', 'participantes'],
    });
    if (!all || all.length === 0) {
      throw new NotFoundException('No hay actividades pendientes');
    }
    return all;
  }

  async getAllCompletada() {
    const all = await this.activityRepository.find({
      where: { estado: 'COMPLETADA' },
      order: { id: 'ASC' },
      relations: ['creador'],
    });
    if (!all || all.length === 0) {
      throw new NotFoundException('No hay actividades completadas');
    }
    return all;
  }

  async getAllCancelada() {
    const all = await this.activityRepository.find({
      where: { estado: 'CANCELADA' },
      order: { id: 'ASC' },
      relations: ['creador'],
    });
    if (!all || all.length === 0) {
      throw new NotFoundException('No hay actividades canceladas');
    }
    return all;
  }

  async getAllEnProceso() {
    const all = await this.activityRepository.find({
      where: { estado: 'EN_PROCESO' },
      order: { id: 'ASC' },
      relations: ['creador', 'participantes'],
    });
    return all;
  }

  async getByPrioridadAlta() {
    const all = await this.activityRepository.find({
      where: { prioridad: 'ALTA' },
      order: { id: 'ASC' },
      relations: ['creador'],
    });
    if (!all || all.length === 0) {
      throw new NotFoundException('No hay actividades con prioridad alta');
    }
    return all;
  }

  async getByPrioridadMedia() {
    const all = await this.activityRepository.find({
      where: { prioridad: 'MEDIA' },
      order: { id: 'ASC' },
      relations: ['creador'],
    });
    return all;
  }

  async getByPrioridadBaja() {
    const all = await this.activityRepository.find({
      where: { prioridad: 'BAJA' },
      order: { id: 'ASC' },
      relations: ['creador'],
    });
    return all;
  }

  async getAllByCreador(creadoPor: number) {
    const all = await this.activityRepository.find({
      where: { creador_id: creadoPor },
      order: { fecha_inicio: 'ASC' },
      relations: ['creador', 'participantes', 'documentos'],
    });
    return all;
  }

  async getById(id: number) {
    const actividad = await this.activityRepository.findOne({
      where: { id },
      relations: ['creador', 'participantes', 'documentos', 'rolesPermitidos'],
    });

    if (!actividad) {
      throw new NotFoundException('Actividad no encontrada');
    }

    return actividad;
  }

  async create(createActivityDto: CreateActivityDto) {
    const existe = await this.activityRepository.findOne({
      where: {
        titulo: createActivityDto.titulo,
        creador_id: createActivityDto.creador_id,
      },
    });

    if (existe) {
      throw new ConflictException('Ya existe una actividad con este título');
    }

    const { creador_id, documentos, ...rest } = createActivityDto;
    const actividad = this.activityRepository.create({
      ...rest,
      creador: creador_id ? { id: creador_id } : undefined,
      documentos: Array.isArray(documentos)
        ? documentos.map((id) => ({ id }))
        : undefined,
    });

    return await this.activityRepository.save(actividad);
  }

  async update(id: number, updateActivityDto: any) {
    const actividad = await this.activityRepository.findOne({
      where: { id },
    });

    if (!actividad) {
      throw new NotFoundException('Actividad no encontrada');
    }

    Object.assign(actividad, updateActivityDto);
    return await this.activityRepository.save(actividad);
  }

  async cambiarEstado(id: number, nuevoEstado: string) {
    const actividad = await this.activityRepository.findOne({
      where: { id },
    });

    if (!actividad) {
      throw new NotFoundException('Actividad no encontrada');
    }

    actividad.estado = nuevoEstado as any;
    return await this.activityRepository.save(actividad);
  }

  async delete(id: number) {
    const resultado = await this.activityRepository.delete(id);

    if (resultado.affected === 0) {
      throw new NotFoundException('Actividad no encontrada');
    }

    return { mensaje: 'Actividad eliminada correctamente' };
  }

  async obtenerProximas7Dias() {
    const hoy = new Date();
    const en7Dias = new Date(hoy.getTime() + 7 * 24 * 60 * 60 * 1000);

    const actividades = await this.activityRepository.find({
      where: {
        fecha_inicio: undefined,
      },
      relations: ['creador', 'participantes'],
    });

    return actividades.filter(
      (a) => a.fecha_inicio >= hoy && a.fecha_inicio <= en7Dias,
    );
  }

  async obtenerActividadesHoy() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const mañana = new Date(hoy);
    mañana.setDate(mañana.getDate() + 1);

    const actividades = await this.activityRepository.find({
      relations: ['creador', 'participantes'],
    });

    return actividades.filter(
      (a) =>
        a.fecha_inicio >= hoy && a.fecha_inicio < mañana,
    );
  }
}

