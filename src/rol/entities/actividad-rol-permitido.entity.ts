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
import { Rol } from './rol.entity';

@Entity('actividad_rol_permitido')
@Unique(['actividad', 'rol'])
export class ActividadRolPermitido {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  actividad_id: number;

  @Column()
  rol_id: number;

  @CreateDateColumn()
  fecha_creacion: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Actividad, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'actividad_id' })
  actividad: Actividad;

  @ManyToOne(() => Rol, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;
}
