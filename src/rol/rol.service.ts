import {
  ConflictException,
  HttpException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Rol } from './entities/rol.entity';
import { CreateRolDto } from './dto/create-rol.dto';

@Injectable()
export class RolService {
  constructor(
    @InjectRepository(Rol)
    private rolRepository: Repository<Rol>,
  ) {}

  async findAll() {
    try {
      return await this.rolRepository.find({
        where: {
          estado: true,
        },
        order: {
          id: 'ASC',
        },
      });
    } catch (error) {
      throw new NotFoundException('rolsses not founds');
    }
  }

  async desactive(id: number) {
    const exist = await this.rolRepository.findOne({
      where: {
        id: id,
      },
    });
    if (!exist) {
      throw new NotFoundException('rol no encontrado');
    }
    exist.estado = false;
    await this.rolRepository.save(exist);
  }

  async create(rol: CreateRolDto) {
    const exist = await this.rolRepository.findOne({
      where: {
        nombre: rol.nombre,
      },
    });
    if (exist) {
      throw new ConflictException('el rol ya existe');
    }
    await this.rolRepository.save(rol);
  }
}
