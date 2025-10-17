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

export type EstadoActividad = 'PENDIENTE' | 'COMPLETADA' | 'CANCELADA';
export type PrioridadActividad = 'ALTA' | 'MEDIA' | 'BAJA';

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
    enum: ['PENDIENTE', 'COMPLETADA', 'CANCELADA'],
    default: 'PENDIENTE',
  })
  estado: EstadoActividad;

  @Column({ type: 'enum', enum: ['ALTA', 'MEDIA', 'BAJA'], default: 'MEDIA' })
  prioridad: PrioridadActividad;

  @Column()
  usuario_id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.actividades, {
    nullable: false,
  })
  @JoinColumn({ name: 'usuario_id', referencedColumnName: 'id' })
  usuario: Usuario;

  @OneToMany(() => Documento, (documento) => documento.actividad)
  documentos: Documento[];
}
