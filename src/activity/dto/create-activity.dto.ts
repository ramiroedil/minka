import {
  IsArray,
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export type EstadoActividad = 'PENDIENTE' | 'COMPLETADA' | 'CANCELADA';
export type PrioridadActividad = 'ALTA' | 'MEDIA' | 'BAJA';

export class CreateActivityDto {
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsDate()
  @IsNotEmpty()
  fecha_inicio: Date;

  @IsDate()
  @IsNotEmpty()
  fecha_fin: Date;

  @IsEnum(['PENDIENTE', 'COMPLETADA', 'CANCELADA'], {
    message: 'Estado inválido',
  })
  @IsNotEmpty()
  estado: EstadoActividad;

  @IsEnum(['ALTA', 'MEDIA', 'BAJA'], {
    message: 'Prioridad inválida',
  })
  @IsNotEmpty()
  prioridad: PrioridadActividad;

  @IsNumber()
  @IsNotEmpty()
  usuario_id: number;

  @IsArray()
  @IsNotEmpty()
  documentos: number[];
}
