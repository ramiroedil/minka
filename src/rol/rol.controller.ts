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
} from '@nestjs/common';
import { RolService } from './rol.service';
import { CreateRolDto } from './dto/create-rol.dto';

@Controller('rol')
export class RolController {
  constructor(private readonly rolService: RolService) {}

  @Get('all')
  async loadAll() {
    return await this.rolService.findAll();
  }

  @Patch('desactive')
  async desactive(@Body() id: string) {
    return await this.rolService.desactive(+id);
  }

  @Post('create')
  async create(@Body() rol: CreateRolDto) {
    return await this.rolService.create(rol);
  }
}
