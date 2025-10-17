import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Documento } from './entities/document.entity';
import { DocumentoQr } from './entities/documento-qr.entity';
import { PermisoDocumento } from './entities/permiso-documento.entity';
import { StorageController } from './storage.controller';
import { StorageService } from './storage.service';
import { DocumentoQrService } from './documento-qr.service';
import { PermisoDocumentoService } from './permiso-documento.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Documento, DocumentoQr, PermisoDocumento]),
  ],
  controllers: [StorageController],
  providers: [StorageService, DocumentoQrService, PermisoDocumentoService],
  exports: [StorageService, DocumentoQrService, PermisoDocumentoService],
})
export class StorageModule {}
