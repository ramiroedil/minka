import {
  ConflictException,
  HttpException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { UpdateUsuarioDto } from './dto/update-user.dto';
import { CreateUsuarioDto } from './dto/create-user.dto';
import { forwardRef } from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { CredentialDto } from './dto/credential.dto';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
  ) {}

  async findAll() {
    try {
      return await this.usuarioRepository.find({
        where: {
          activo: true,
        },
        order: {
          id: 'ASC',
        },
      });
    } catch (error) {
      throw new NotFoundException('No se encontraron usuarios');
    }
  }

  async findOne(id: number) {
    try {
      return await this.usuarioRepository.findOne({
        where: {
          id,
          activo: true,
        },
      });
    } catch (error) {
      throw new NotFoundException('No se encontró el usuario');
    }
  }

  async findByEmail(email: string) {
    try {
      return await this.usuarioRepository.findOne({
        where: {
          email: email,
          activo: true,
        },
      });
    } catch (error) {
      throw new NotFoundException('No se encontró el usuario');
    }
  }

  async create(createUsuarioDto: CreateUsuarioDto) {
    try {
      const encrypt = await this.authService.hashPassword(
        createUsuarioDto.password,
      );
      createUsuarioDto.password = encrypt;
      return await this.usuarioRepository.save(createUsuarioDto);
    } catch (error) {
      throw new Error('Error al crear el usuario');
    }
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    try {
      if (updateUsuarioDto.password) {
        updateUsuarioDto.password = await this.authService.hashPassword(
          updateUsuarioDto.password,
        );
      }
      return await this.usuarioRepository.update(id, updateUsuarioDto);
    } catch (error) {
      throw new HttpException('Error al actualizar el usuario', 500);
    }
  }

  async changePassword(id: number, oldPassword: string, newPassword: string) {
    try {
      const exist = await this.usuarioRepository.findOne({
        where: {
          id,
        },
      });
      if (!exist) {
        throw new NotFoundException('No se encontró el usuario');
      }
      const isMatch = await this.authService.comparePassword(
        oldPassword,
        exist.password,
      );
      if (!isMatch) {
        throw new HttpException('La contraseña es incorrecta', 400);
      }
      return await this.usuarioRepository.update(id, {
        password: await this.authService.hashPassword(newPassword),
      });
    } catch (error) {
      throw new HttpException('Error al cambiar la contraseña', 500);
    }
  }

  async remove(id: number) {
    try {
      return await this.usuarioRepository.update(id, {
        activo: false,
      });
    } catch (error) {
      throw new HttpException('Error al eliminar el usuario', 500);
    }
  }

  async existUser(email: string) {
    const exist = await this.usuarioRepository.findOne({
      where: {
        email,
      },
    });
    if (exist) {
      throw new Error('El usuario ya existe');
    }
  }

  async login(loginDto: CredentialDto) {
    console.log('::::::login', loginDto);
    const user = await this.usuarioRepository.findOne({
      where: {
        email: loginDto.email,
        activo: true,
      },
    });
    if (!user) {
      throw new NotFoundException('No se encontró el usuario');
    }
    const isPassworValid = await this.authService.comparePassword(
      loginDto.password,
      user.password,
    );
    if (!isPassworValid) {
      throw new HttpException('La contraseña es incorrecta', 400);
    }
    const accessToken = await this.authService.generateJWT(loginDto);

    return {
      success: true,
      user: {
        id: user.id,
        nombre: user.nombre,
        paterno: user.paterno,
        materno: user.materno,
        email: user.email,
        telefono: user.telefono,
        has_access: user.activo,
      },
      token: accessToken,
    };
  }
}
