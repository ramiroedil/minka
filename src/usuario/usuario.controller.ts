import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  UseGuards,
  Put,
  UnauthorizedException,
  Headers,
  ConflictException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UpdateUsuarioDto } from './dto/update-user.dto';
import { CreateUsuarioDto } from './dto/create-user.dto';
import { forwardRef, Inject } from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { CredentialDto } from './dto/credential.dto';

@Controller('usuario')
export class UsuarioController {
  constructor(
    private readonly usuarioService: UsuarioService,
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
  ) {}

  @Get()
  async findAll() {
    return await this.usuarioService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.usuarioService.findOne(+id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUsuarioDto: UpdateUsuarioDto,
  ) {
    return await this.usuarioService.update(+id, updateUsuarioDto);
  }

  @Post('register')
  async register(@Body() createUsuarioDto: CreateUsuarioDto) {
    console.log(createUsuarioDto);
    try {
      console.log(':::::::create user section');
      console.log('Nuevo usuario', createUsuarioDto);
      await this.usuarioService.existUser(createUsuarioDto.email);
      return await this.usuarioService.create(createUsuarioDto);
    } catch (error) {
      console.log(error.message);
      switch (error.message) {
        case 'El usuario ya existe':
          throw new ConflictException('El correo ya está registrado');
        case 'Error al crear el usuario':
          throw new BadRequestException('Error al crear el usuario');
        default:
          throw new InternalServerErrorException(error.message);
      }
    }
  }

  @Post('login')
  async login(@Body() loginDto: CredentialDto) {
    return await this.usuarioService.login(loginDto);
  }
}
