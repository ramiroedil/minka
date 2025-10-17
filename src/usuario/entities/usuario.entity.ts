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

  @Column({ length: 100 })
  email: string;

  @Column({ length: 255 })
  password: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @OneToMany(() => Actividad, (actividad) => actividad.usuario)
  actividades: Actividad[];

  @OneToMany(() => Documento, (documento) => documento.usuario)
  documentos: Documento[];

  @OneToMany(() => Notificacion, (notificacion) => notificacion.usuario)
  notificaciones: Notificacion[];

  @OneToMany(() => UserRol, (usuarioRol) => usuarioRol.usuario)
  usuarioRols: UserRol[];
}
