import {
  IsArray,
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsOptional,
  IsBoolean,
} from 'class-validator';

export type EstadoActividad = 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADA' | 'CANCELADA';
export type PrioridadActividad = 'ALTA' | 'MEDIA' | 'BAJA';
export type TipoActividad = 'PERSONAL' | 'TRABAJO' | 'REUNION' | 'EVENTO';
export type RepetirActividad = 'NINGUNA' | 'DIARIA' | 'SEMANAL' | 'MENSUAL' | 'ANUAL';
export type NivelAccesoActividad = 'PUBLICO' | 'PRIVADO';

export class CreateActivityDto {
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsString()
  @IsOptional()
  descripcion: string;

  @IsNotEmpty()
  fecha_inicio: Date;

  @IsNotEmpty()
  fecha_fin: Date;

  @IsEnum(['PENDIENTE', 'EN_PROCESO', 'COMPLETADA', 'CANCELADA'], {
    message: 'Estado inválido',
  })
  @IsOptional()
  estado: EstadoActividad = 'PENDIENTE';

  @IsEnum(['ALTA', 'MEDIA', 'BAJA'], {
    message: 'Prioridad inválida',
  })
  @IsOptional()
  prioridad: PrioridadActividad = 'MEDIA';

  @IsEnum(['PERSONAL', 'TRABAJO', 'REUNION', 'EVENTO'], {
    message: 'Tipo inválido',
  })
  @IsOptional()
  tipo: TipoActividad = 'PERSONAL';

  @IsString()
  @IsOptional()
  ubicacion: string;

  @IsString()
  @IsOptional()
  link_videoconferencia: string;

  @IsNumber()
  @IsOptional()
  recordatorio_minutos: number = 15;

  @IsBoolean()
  @IsOptional()
  es_todo_el_dia: boolean = false;

  @IsEnum(['NINGUNA', 'DIARIA', 'SEMANAL', 'MENSUAL', 'ANUAL'], {
    message: 'Repetir inválido',
  })
  @IsOptional()
  repetir: RepetirActividad = 'NINGUNA';

  @IsString()
  @IsOptional()
  color: string = '#3498db';

  @IsEnum(['PUBLICO', 'PRIVADO'], {
    message: 'Nivel de acceso inválido',
  })
  @IsOptional()
  nivel_acceso: NivelAccesoActividad = 'PRIVADO';

  @IsNumber()
  @IsNotEmpty()
  creador_id: number;

  @IsArray()
  @IsOptional()
  documentos: number[];
}

