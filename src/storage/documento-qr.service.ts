import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentoQr } from './entities/documento-qr.entity';

@Injectable()
export class DocumentoQrService {
  constructor(
    @InjectRepository(DocumentoQr)
    private readonly qrRepository: Repository<DocumentoQr>,
  ) {}

  async generarCodigoQr(documentoId: number, creadoPor: number) {
    const codigo = this.generarCodigo();

    const qr = this.qrRepository.create({
      documento_id: documentoId,
      codigo_qr: codigo,
      creado_por: creadoPor,
      activo: true,
    });

    return await this.qrRepository.save(qr);
  }

  async obtenerPorDocumento(documentoId: number) {
    const qrs = await this.qrRepository.find({
      where: { documento_id: documentoId, activo: true },
      relations: ['documento', 'usuario'],
    });

    if (!qrs.length) {
      throw new NotFoundException(
        'No hay códigos QR activos para este documento',
      );
    }

    return qrs;
  }

  async obtenerPorCodigo(codigo: string) {
    const qr = await this.qrRepository.findOne({
      where: { codigo_qr: codigo, activo: true },
      relations: ['documento', 'usuario'],
    });

    if (!qr) {
      throw new NotFoundException('Código QR no encontrado o inactivo');
    }

    return qr;
  }

  async desactivarQr(qrId: number) {
    const qr = await this.qrRepository.findOne({ where: { id: qrId } });

    if (!qr) {
      throw new NotFoundException('Código QR no encontrado');
    }

    qr.activo = false;
    return await this.qrRepository.save(qr);
  }

  private generarCodigo(): string {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = 'QR';
    for (let i = 0; i < 8; i++) {
      codigo += caracteres.charAt(
        Math.floor(Math.random() * caracteres.length),
      );
    }
    return codigo;
  }
}

