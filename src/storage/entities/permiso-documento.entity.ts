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
import { Documento } from './document.entity';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Entity('permiso_documento')
@Unique(['documento', 'usuario', 'tipo_permiso'])
export class PermisoDocumento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  documento_id: number;

  @Column()
  usuario_id: number;

  @Column({
    type: 'enum',
    enum: ['VER', 'DESCARGAR', 'EDITAR', 'ELIMINAR'],
  })
  tipo_permiso: string;

  @Column()
  otorgado_por: number;

  @CreateDateColumn()
  fecha_otorgado: Date;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Documento, (doc) => doc.permisos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'documento_id' })
  documento: Documento;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'otorgado_por' })
  otorgadoPor: Usuario;
}

