import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Actividad } from 'src/activity/entities/activity.entity';
import { Documento } from 'src/storage/entities/document.entity';
import { Notificacion } from 'src/notifications/entities/notifications.entity';
import { UserRol } from 'src/usuario_rol/entities/usuario_rol.entity';
import { ParticipanteActividad } from 'src/participante-actividad/entities/participante-actividad.entity';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 100 })
  paterno: string;

  @Column({ length: 100 })
  materno: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 255 })
  password: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ length: 100, nullable: true })
  cargo: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn()
  fecha_creacion: Date;

  @Column({ type: 'datetime', nullable: true })
  ultimo_acceso: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @OneToMany(() => Actividad, (actividad) => actividad.creador)
  actividades_creadas: Actividad[];

  @OneToMany(
    () => ParticipanteActividad,
    (participante) => participante.usuario,
  )
  participaciones: ParticipanteActividad[];

  @OneToMany(() => Documento, (documento) => documento.usuario)
  documentos: Documento[];

  @OneToMany(() => Notificacion, (notificacion) => notificacion.usuario)
  notificaciones: Notificacion[];

  @OneToMany(() => UserRol, (usuarioRol) => usuarioRol.usuario)
  usuarioRoles: UserRol[];
}

