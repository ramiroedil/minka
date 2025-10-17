import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Unique,
} from 'typeorm';
import { Actividad } from 'src/activity/entities/activity.entity';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Entity('participante_actividad')
@Unique(['actividad', 'usuario'])
export class ParticipanteActividad {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  actividad_id: number;

  @Column()
  usuario_id: number;

  @Column({
    type: 'enum',
    enum: ['ORGANIZADOR', 'PARTICIPANTE', 'OBSERVADOR'],
    default: 'PARTICIPANTE',
  })
  rol_actividad: string;

  @Column({
    type: 'enum',
    enum: ['PENDIENTE', 'ACEPTADA', 'RECHAZADA'],
    default: 'PENDIENTE',
  })
  estado_invitacion: string;

  @Column({ type: 'boolean', default: false })
  puede_editar: boolean;

  @Column({ type: 'boolean', default: false })
  puede_invitar: boolean;

  @Column({ type: 'boolean', default: true })
  puede_ver_documentos: boolean;

  @Column({ type: 'boolean', default: false })
  puede_subir_documentos: boolean;

  @Column({ type: 'boolean', default: false })
  puede_eliminar: boolean;

  @CreateDateColumn()
  fecha_invitacion: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_respuesta: Date;

  @Column({ nullable: true })
  invitado_por: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Actividad, (actividad) => actividad.participantes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'actividad_id' })
  actividad: Actividad;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @ManyToOne(() => Usuario, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'invitado_por' })
  invitadoPor: Usuario;
}
