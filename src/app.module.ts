import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { UsuarioModule } from './usuario/usuario.module';
import { RolModule } from './rol/rol.module';
import { UsuarioRolModule } from './usuario_rol/usuario_rol.module';
import { DatabaseModule } from './database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuario/entities/usuario.entity';
import { Rol } from './rol/entities/rol.entity';
import { UserRol } from './usuario_rol/entities/usuario_rol.entity';
import { ActivityModule } from './activity/activity.module';
import { StorageModule } from './storage/storage.module';
import { NotificationsModule } from './notifications/notifications.module';
import { Actividad } from './activity/entities/activity.entity';
import { Documento } from './storage/entities/document.entity';
import { Notificacion } from './notifications/entities/notifications.entity';
import { MinkaSeeder } from './usuario/seeders/minka.seeders';
import { UsuarioService } from './usuario/usuario.service';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
// NUEVAS IMPORTACIONES
import { ParticipanteActividad } from './participante-actividad/entities/participante-actividad.entity';
import { DocumentoQr } from './storage/entities/documento-qr.entity';
import { PermisoDocumento } from './storage/entities/permiso-documento.entity';
import { ActividadRolPermitido } from './rol/entities/actividad-rol-permitido.entity';
import { DocumentoRolPermitido } from './rol/entities/documento-rol-permitido.entity';
import { ParticipanteActividadModule } from './participante-actividad/participante-actividad.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    ServeStaticModule.forRoot(
      {
        rootPath: join(__dirname, '..', 'public'),
        serveRoot: '/policy',
      },
      {
        rootPath: join(__dirname, '..', 'public/storage/docs'),
        serveRoot: '/app',
        serveStaticOptions: {
          maxAge: 14 * 24 * 60 * 60 * 1000,
          immutable: true,
          cacheControl: true,
          setHeaders: (res) => {
            res.setHeader(
              'Cache-Control',
              'public, max-age=1209600, immutable',
            );
          },
        },
      },
    ),
    AuthModule,
    TypeOrmModule.forFeature([
      Usuario,
      UserRol,
      Rol,
      Actividad,
      Documento,
      Notificacion,
      // NUEVAS ENTIDADES
      ParticipanteActividad,
      DocumentoQr,
      PermisoDocumento,
      ActividadRolPermitido,
      DocumentoRolPermitido,
    ]),
    UsuarioModule,
    RolModule,
    UsuarioRolModule,
    DatabaseModule,
    ActivityModule,
    StorageModule,
    NotificationsModule,
    ParticipanteActividadModule, // NUEVO MÓDULO
  ],
  controllers: [AppController],
  providers: [MinkaSeeder, UsuarioService],
})
export class AppModule {}

