import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Entity('notificacion')
export class Notificacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text' })
  mensaje: string;

  @CreateDateColumn({ name: 'fecha_envio' })
  fecha_envio: Date;

  @Column({ type: 'boolean', default: false })
  leida: boolean;

  @ManyToOne(() => Usuario, (usuario) => usuario.notificaciones, {
    nullable: false,
  })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;
}
