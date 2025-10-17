import {
  ConflictException,
  HttpException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRol } from './entities/usuario_rol.entity';

@Injectable()
export class UserRolService {
  constructor(
    @InjectRepository(UserRol)
    private userrolRepository: Repository<UserRol>,
  ) {}
}
