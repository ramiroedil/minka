import { Usuario } from 'src/usuario/entities/usuario.entity';
import { UserRol } from 'src/usuario_rol/entities/usuario_rol.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('rol')
export class Rol {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @CreateDateColumn()
  created_at: Date;

  @Column({ default: true })
  estado: boolean;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @OneToMany(() => UserRol, (userRol) => userRol.rol)
  userRoles: UserRol[];
}
