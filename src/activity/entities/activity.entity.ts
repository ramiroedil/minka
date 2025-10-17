import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Usuario } from 'src/usuario/entities/usuario.entity';
import { Documento } from 'src/storage/entities/document.entity';
import { ParticipanteActividad } from 'src/participante-actividad/entities/participante-actividad.entity';
import { ActividadRolPermitido } from 'src/rol/entities/actividad-rol-permitido.entity';

export type EstadoActividad = 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADA' | 'CANCELADA';
export type PrioridadActividad = 'ALTA' | 'MEDIA' | 'BAJA';
export type TipoActividad = 'PERSONAL' | 'TRABAJO' | 'REUNION' | 'EVENTO';
export type RepetirActividad = 'NINGUNA' | 'DIARIA' | 'SEMANAL' | 'MENSUAL' | 'ANUAL';
export type NivelAccesoActividad = 'PUBLICO' | 'PRIVADO';

@Entity('actividad')
export class Actividad {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'datetime' })
  fecha_inicio: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_fin: Date;

  @Column({
    type: 'enum',
    enum: ['ALTA', 'MEDIA', 'BAJA'],
    default: 'MEDIA',
  })
  prioridad: PrioridadActividad;

  @Column({
    type: 'enum',
    enum: ['PENDIENTE', 'EN_PROCESO', 'COMPLETADA', 'CANCELADA'],
    default: 'PENDIENTE',
  })
  estado: EstadoActividad;

  @Column({
    type: 'enum',
    enum: ['PERSONAL', 'TRABAJO', 'REUNION', 'EVENTO'],
    default: 'PERSONAL',
  })
  tipo: TipoActividad;

  @Column({ length: 200, nullable: true })
  ubicacion: string;

  @Column({ length: 500, nullable: true })
  link_videoconferencia: string;

  @Column({ type: 'int', default: 15 })
  recordatorio_minutos: number;

  @Column({ type: 'boolean', default: false })
  es_todo_el_dia: boolean;

  @Column({
    type: 'enum',
    enum: ['NINGUNA', 'DIARIA', 'SEMANAL', 'MENSUAL', 'ANUAL'],
    default: 'NINGUNA',
  })
  repetir: RepetirActividad;

  @Column({ length: 7, default: '#3498db' })
  color: string;

  @Column({
    type: 'enum',
    enum: ['PUBLICO', 'PRIVADO'],
    default: 'PRIVADO',
  })
  nivel_acceso: NivelAccesoActividad;

  @Column()
  creador_id: number;

  @CreateDateColumn()
  fecha_creacion: Date;

  @UpdateDateColumn()
  fecha_actualizacion: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.actividades_creadas, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'creador_id', referencedColumnName: 'id' })
  creador: Usuario;

  @OneToMany(
    () => ParticipanteActividad,
    (participante) => participante.actividad,
    { cascade: true },
  )
  participantes: ParticipanteActividad[];

  @OneToMany(() => Documento, (documento) => documento.actividad)
  documentos: Documento[];

  @OneToMany(
    () => ActividadRolPermitido,
    (rolPermitido) => rolPermitido.actividad,
  )
  rolesPermitidos: ActividadRolPermitido[];
}
