import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Actividad } from './entities/activity.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { typeOrmConfig } from 'src/config/typeorm.config';
import { CreateActivityDto } from './dto/create-activity.dto';

@Injectable()
export class ActivityService {
  constructor(
    @InjectRepository(Actividad)
    private readonly activityRepository: Repository<Actividad>,
  ) {}

  async getAll() {
    const all = await this.activityRepository.find({
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getAllPendiente() {
    const all = await this.activityRepository.find({
      where: {
        estado: 'PENDIENTE',
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getAllCompletada() {
    const all = await this.activityRepository.find({
      where: {
        estado: 'COMPLETADA',
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getAllCancelada() {
    const all = await this.activityRepository.find({
      where: {
        estado: 'CANCELADA',
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getByPrioridadAlta() {
    const all = await this.activityRepository.find({
      where: {
        prioridad: 'ALTA',
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getByPrioridadMedia() {
    const all = await this.activityRepository.find({
      where: {
        prioridad: 'MEDIA',
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getByPrioridadBaja() {
    const all = await this.activityRepository.find({
      where: {
        prioridad: 'BAJA',
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async getAllByUser(userId: number) {
    const all = await this.activityRepository.find({
      where: {
        usuario_id: userId,
      },
      order: {
        id: 'ASC',
      },
    });
    if (!all) {
      throw new NotFoundException('Actividades no encontradas');
    }
    return all;
  }

  async create(activity: CreateActivityDto) {
    const isCrated = await this.activityRepository.findOne({
      where: {
        titulo: activity.titulo,
        usuario_id: activity.usuario_id,
      },
    });
    if (isCrated) {
      throw new ConflictException('La actividad ya existe');
    } else {
      // create
    }
  }
}
