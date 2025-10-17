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
import { Documento } from 'src/storage/entities/document.entity';
import { Rol } from './rol.entity';

@Entity('documento_rol_permitido')
@Unique(['documento', 'rol'])
export class DocumentoRolPermitido {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  documento_id: number;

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

  @ManyToOne(() => Documento, (doc) => doc.rolesPermitidos, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'documento_id' })
  documento: Documento;

  @ManyToOne(() => Rol, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;
}
