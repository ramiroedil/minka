import { Rol } from 'src/rol/entities/rol.entity';
import { Usuario } from 'src/usuario/entities/usuario.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('usuario_rol')
export class UserRol {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  rol_id: number;

  @Column()
  usuario_id: number;

  @Column({ default: true })
  estado: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToMany(() => Rol, (rol) => rol.id)
  @JoinColumn({ name: 'rol_id', referencedColumnName: 'id' })
  rol: Rol;

  @ManyToOne(() => Usuario, (usuario) => usuario.usuarioRols)
  @JoinColumn({ name: 'usuario_id', referencedColumnName: 'id' })
  usuario: Usuario;
}
