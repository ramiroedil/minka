import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserRol } from 'src/usuario_rol/entities/usuario_rol.entity';
import { ActividadRolPermitido } from './actividad-rol-permitido.entity';
import { DocumentoRolPermitido } from './documento-rol-permitido.entity';

@Entity('rol')
export class Rol {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn()
  fecha_creacion: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @OneToMany(() => UserRol, (userRol) => userRol.rol)
  usuarioRoles: UserRol[];

  @OneToMany(
    () => ActividadRolPermitido,
    (actividadRol) => actividadRol.rol,
  )
  actividadesPermitidas: ActividadRolPermitido[];

  @OneToMany(
    () => DocumentoRolPermitido,
    (documentoRol) => documentoRol.rol,
  )
  documentosPermitidos: DocumentoRolPermitido[];
}
