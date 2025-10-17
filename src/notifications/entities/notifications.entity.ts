import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Usuario } from 'src/usuario/entities/usuario.entity';
import { Actividad } from 'src/activity/entities/activity.entity';
import { Documento } from 'src/storage/entities/document.entity';
import { Rol } from 'src/rol/entities/rol.entity';

export type TipoNotificacion =
  | 'INVITACION'
  | 'RECORDATORIO'
  | 'DOCUMENTO_COMPARTIDO'
  | 'ACTIVIDAD_ACTUALIZADA'
  | 'SISTEMA'
  | 'ROL_ASIGNADO';

@Entity('notificacion')
export class Notificacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text' })
  mensaje: string;

  @Column({
    type: 'enum',
    enum: [
      'INVITACION',
      'RECORDATORIO',
      'DOCUMENTO_COMPARTIDO',
      'ACTIVIDAD_ACTUALIZADA',
      'SISTEMA',
      'ROL_ASIGNADO',
    ],
  })
  tipo: TipoNotificacion;

  @Column()
  usuario_id: number;

  @Column({ nullable: true })
  actividad_id: number;

  @Column({ nullable: true })
  documento_id: number;

  @Column({ nullable: true })
  rol_id: number;

  @Column({ nullable: true })
  enviado_por: number;

  @CreateDateColumn()
  fecha_envio: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_leida: Date;

  @Column({ type: 'boolean', default: false })
  leida: boolean;

  @Column({ type: 'boolean', default: false })
  accion_requerida: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.notificaciones, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @ManyToOne(() => Actividad, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'actividad_id' })
  actividad: Actividad;

  @ManyToOne(() => Documento, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'documento_id' })
  documento: Documento;

  @ManyToOne(() => Rol, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;

  @ManyToOne(() => Usuario, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'enviado_por' })
  enviador: Usuario;
}

