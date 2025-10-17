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

@Entity('documento')
export class Documento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  nombre: string;

  @Column({ length: 500 })
  ruta_archivo: string;

  @Column({ length: 50 })
  tipo_archivo: string;

  @Column({ type: 'bigint' })
  tamaño: number;

  @Column({ default: true })
  estado: boolean;

  @Column({ nullable: false })
  usuario_id: number;

  @Column({ nullable: true })
  actividad_id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.documentos, {
    nullable: false,
  })
  @JoinColumn({ name: 'usuario_id', referencedColumnName: 'id' })
  usuario: Usuario;

  @ManyToOne(() => Actividad, (actividad) => actividad.documentos, {
    nullable: true,
  })
  @JoinColumn({ name: 'actividad_id', referencedColumnName: 'id' })
  actividad?: Actividad;
}
