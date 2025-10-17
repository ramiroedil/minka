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

@Entity('documento_qr')
@Unique(['codigo_qr'])
export class DocumentoQr {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  documento_id: number;

  @Column({ length: 100 })
  codigo_qr: string;

  @Column()
  creado_por: number;

  @CreateDateColumn()
  fecha_creacion: Date;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;

  @ManyToOne(() => Documento, (doc) => doc.codigosQr, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'documento_id' })
  documento: Documento;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'creado_por' })
  usuario: Usuario;
}
