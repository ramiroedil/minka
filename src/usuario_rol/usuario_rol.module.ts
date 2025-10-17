import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRol } from './entities/usuario_rol.entity';
import { UserRolController } from './usuario_rol.controller';
import { UserRolService } from './usuario_rol.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserRol])],
  controllers: [UserRolController],
  providers: [UserRolService],
  exports: [UserRolService],
})
export class UsuarioRolModule {}
