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
      relations: ['usuario', 'actividad', 'codigosQr', 'permisos'],
    });
    if (!all || all.length === 0) {
      throw new NotFoundException('No se encontraron documentos');
    }
    return all;
  }

  async findByUser(userId: number) {
    const allUser = await this.storageRepository.find({
      where: { subido_por: userId },
      relations: ['usuario', 'actividad'],
    });
    return allUser;
  }

  async findByActivity(activityId: number) {
    const allActivity = await this.storageRepository.find({
      where: { actividad_id: activityId },
      relations: ['usuario', 'actividad', 'codigosQr'],
    });
    return allActivity;
  }

  async findById(id: number) {
    const documento = await this.storageRepository.findOne({
      where: { id },
      relations: ['usuario', 'actividad', 'codigosQr', 'permisos'],
    });

    if (!documento) {
      throw new NotFoundException('Documento no encontrado');
    }

    return documento;
  }

  async create(createDocDto: CreateDocDto): Promise<Documento> {
    const newDoc = this.storageRepository.create({
      nombre: createDocDto.name,
      nombre_original: createDocDto.name,
      ruta_archivo: createDocDto.ruta,
      tipo_archivo: createDocDto.tipo,
      tamaño: createDocDto.tamano,
      subido_por: createDocDto.usuario,
      actividad_id: createDocDto.actividad,
      nivel_acceso: 'PARTICIPANTES',
    });

    return await this.storageRepository.save(newDoc);
  }

  async update(id: number, updateDocDto: any) {
    const documento = await this.storageRepository.findOne({
      where: { id },
    });

    if (!documento) {
      throw new NotFoundException('Documento no encontrado');
    }

    Object.assign(documento, updateDocDto);
    return await this.storageRepository.save(documento);
  }

  async delete(id: number) {
    const resultado = await this.storageRepository.delete(id);

    if (resultado.affected === 0) {
      throw new NotFoundException('Documento no encontrado');
    }

    return { mensaje: 'Documento eliminado correctamente' };
  }

  async cambiarNivelAcceso(id: number, nuevoNivel: string) {
    const documento = await this.storageRepository.findOne({
      where: { id },
    });

    if (!documento) {
      throw new NotFoundException('Documento no encontrado');
    }

    documento.nivel_acceso = nuevoNivel;
    return await this.storageRepository.save(documento);
  }

  async incrementarVersion(id: number) {
    const documento = await this.storageRepository.findOne({
      where: { id },
    });

    if (!documento) {
      throw new NotFoundException('Documento no encontrado');
    }

    documento.version += 1;
    return await this.storageRepository.save(documento);
  }
}
