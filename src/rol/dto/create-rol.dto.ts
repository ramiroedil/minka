import {
  IsString,
  IsEmail,
  IsOptional,
  IsBoolean,
  Length,
} from 'class-validator';

export class CreateRolDto {
  @IsString()
  @Length(1, 100)
  nombre: string;
}
