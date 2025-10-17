import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Documento } from './entities/document.entity';
import { Repository } from 'typeorm';
import { CreateDocDto } from './dto/create-doc.dto';

@Injectable()
export class StorageService {
  constructor(
    @InjectRepository(Documento)
    private readonly storageRepository: Repository<Documento>,
  ) {}

  async findAll() {
    const all = await this.storageRepository.find({
      where: {
        estado: true,
      },
    });
    if (!all) {
      throw new NotFoundException('No se encontraron documentos');
    }
    return all;
  }

  async findByUser(usesrId: number) {
    const allUser = await this.storageRepository.find({
      where: {
        estado: true,
        usuario: {
          id: usesrId,
        },
      },
    });
    if (!allUser) {
      throw new NotFoundException('No se encontraron documentos');
    }
    return allUser;
  }

  async findByActivity(activityId: number) {
    const allActivity = await this.storageRepository.find({
      where: {
        estado: true,
        actividad: {
          id: activityId,
        },
      },
    });
    if (!allActivity) {
      throw new NotFoundException('No se encontraron documentos');
    }
    return allActivity;
  }

  async create(createDocDto: CreateDocDto): Promise<Documento> {
    const isCreated = await this.storageRepository.findOne({
      where: {
        nombre: createDocDto.name,
        usuario: {
          id: createDocDto.usuario,
        },
        actividad: {
          id: createDocDto.actividad,
        },
        estado: true,
      },
    });
    if (isCreated) {
      await this.storageRepository.update(isCreated.id, {
        ...createDocDto,
        usuario: {
          id: createDocDto.usuario,
        },
        actividad: {
          id: createDocDto.actividad,
        },
      });
      return isCreated;
    } else {
      const newDoc = this.storageRepository.create({
        ...createDocDto,
        usuario: {
          id: createDocDto.usuario,
        },
        actividad: {
          id: createDocDto.actividad,
        },
      });
      return await this.storageRepository.save(newDoc);
    }
  }
}
