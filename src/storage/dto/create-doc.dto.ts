import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateDocDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  ruta: string;

  @IsString()
  @IsNotEmpty()
  tipo: string;

  @IsString()
  @IsNotEmpty()
  tamano: number;

  @IsNotEmpty()
  @IsNumber()
  usuario: number;

  @IsOptional()
  @IsNumber()
  actividad: number;
}
