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
import { Actividad } from 'src/activity/entities/activity.entity';
import { DocumentoQr } from './documento-qr.entity';
import { PermisoDocumento } from './permiso-documento.entity';
import { DocumentoRolPermitido } from 'src/rol/entities/documento-rol-permitido.entity';

@Entity('documento')
export class Documento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  nombre: string;

  @Column({ length: 255 })
  nombre_original: string;

  @Column({ length: 500 })
  ruta_archivo: string;

  @Column({ length: 50 })
  tipo_archivo: string;

  @Column({ type: 'bigint' })
  tamaño: number;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  actividad_id: number;

  @Column()
  subido_por: number;

  @Column({
    type: 'enum',
    enum: ['PUBLICO', 'PARTICIPANTES', 'PRIVADO'],
    default: 'PARTICIPANTES',
  })
  nivel_acceso: string;

  @Column({ type: 'int', default: 1 })
  version: number;

  @CreateDateColumn()
  fecha_creacion: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.documentos, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'subido_por', referencedColumnName: 'id' })
  usuario: Usuario;

  @ManyToOne(() => Actividad, (actividad) => actividad.documentos, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'actividad_id', referencedColumnName: 'id' })
  actividad: Actividad;

  @OneToMany(() => DocumentoQr, (qr) => qr.documento, { cascade: true })
  codigosQr: DocumentoQr[];

  @OneToMany(() => PermisoDocumento, (permiso) => permiso.documento, {
    cascade: true,
  })
  permisos: PermisoDocumento[];

  @OneToMany(
    () => DocumentoRolPermitido,
    (rolPermitido) => rolPermitido.documento,
  )
  rolesPermitidos: DocumentoRolPermitido[];
}

