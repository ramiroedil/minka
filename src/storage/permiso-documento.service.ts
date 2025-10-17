import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermisoDocumento } from './entities/permiso-documento.entity';

@Injectable()
export class PermisoDocumentoService {
  constructor(
    @InjectRepository(PermisoDocumento)
    private readonly permisoRepository: Repository<PermisoDocumento>,
  ) {}

  async otorgarPermiso(
    documentoId: number,
    usuarioId: number,
    tipoPermiso: string,
    otorgadoPor: number,
  ) {
    const existe = await this.permisoRepository.findOne({
      where: {
        documento_id: documentoId,
        usuario_id: usuarioId,
        tipo_permiso: tipoPermiso,
      },
    });

    if (existe && existe.activo) {
      throw new ConflictException(
        'Este permiso ya existe para el usuario',
      );
    }

    if (existe && !existe.activo) {
      existe.activo = true;
      return await this.permisoRepository.save(existe);
    }

    const permiso = this.permisoRepository.create({
      documento_id: documentoId,
      usuario_id: usuarioId,
      tipo_permiso: tipoPermiso,
      otorgado_por: otorgadoPor,
      activo: true,
    });

    return await this.permisoRepository.save(permiso);
  }

  async obtenerPermisos(documentoId: number, usuarioId: number) {
    return await this.permisoRepository.find({
      where: {
        documento_id: documentoId,
        usuario_id: usuarioId,
        activo: true,
      },
    });
  }

  async verificarPermiso(
    documentoId: number,
    usuarioId: number,
    tipoPermiso: string,
  ): Promise<boolean> {
    const permiso = await this.permisoRepository.findOne({
      where: {
        documento_id: documentoId,
        usuario_id: usuarioId,
        tipo_permiso: tipoPermiso,
        activo: true,
      },
    });

    return !!permiso;
  }

  async revocarPermiso(permisoId: number) {
    const permiso = await this.permisoRepository.findOne({
      where: { id: permisoId },
    });

    if (!permiso) {
      throw new NotFoundException('Permiso no encontrado');
    }

    permiso.activo = false;
    return await this.permisoRepository.save(permiso);
  }

  async obtenerTodosLosPermisos(documentoId: number) {
    return await this.permisoRepository.find({
      where: { documento_id: documentoId, activo: true },
      relations: ['usuario', 'documento', 'otorgadoPor'],
    });
  }
}
