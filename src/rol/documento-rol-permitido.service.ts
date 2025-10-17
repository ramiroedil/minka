import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentoRolPermitido } from './entities/documento-rol-permitido.entity';

@Injectable()
export class DocumentoRolPermitidoService {
  constructor(
    @InjectRepository(DocumentoRolPermitido)
    private readonly documentoRolRepository: Repository<DocumentoRolPermitido>,
  ) {}

  async asignarRol(documentoId: number, rolId: number) {
    const existe = await this.documentoRolRepository.findOne({
      where: { documento_id: documentoId, rol_id: rolId },
    });

    if (existe) {
      throw new ConflictException('Este rol ya está asignado al documento');
    }

    const asignacion = this.documentoRolRepository.create({
      documento_id: documentoId,
      rol_id: rolId,
    });

    return await this.documentoRolRepository.save(asignacion);
  }

  async obtenerRolesPorDocumento(documentoId: number) {
    const roles = await this.documentoRolRepository.find({
      where: { documento_id: documentoId },
      relations: ['rol', 'documento'],
    });

    if (!roles.length) {
      throw new NotFoundException('No hay roles asignados a este documento');
    }

    return roles;
  }

  async verificarRol(documentoId: number, rolId: number): Promise<boolean> {
    const existe = await this.documentoRolRepository.findOne({
      where: { documento_id: documentoId, rol_id: rolId },
    });

    return !!existe;
  }

  async eliminarRol(documentoRolId: number) {
    const resultado = await this.documentoRolRepository.delete(
      documentoRolId,
    );

    if (resultado.affected === 0) {
      throw new NotFoundException('Asignación no encontrada');
    }

    return { mensaje: 'Rol eliminado del documento' };
  }
}
