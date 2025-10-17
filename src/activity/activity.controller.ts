import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ActivityService } from './activity.service';
import { CreateActivityDto } from './dto/create-activity.dto';

@Controller('activity')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  async getAll() {
    return await this.activityService.getAll();
  }

  @Get('media')
  async getByPrioridadMedia() {
    return await this.activityService.getByPrioridadMedia();
  }

  @Get('alta')
  async getByPrioridadAlta() {
    return await this.activityService.getByPrioridadAlta();
  }

  @Get('baja')
  async getByPrioridadBaja() {
    return await this.activityService.getByPrioridadBaja();
  }

  @Get('pendiente')
  async getByEstadoPendiente() {
    return await this.activityService.getAllPendiente();
  }

  @Get('completada')
  async getByEstadoCompletada() {
    return await this.activityService.getAllCompletada();
  }

  @Get('cancelada')
  async getByEstadoCancelada() {
    return await this.activityService.getAllCancelada();
  }

  @Get('usuario/:id')
  async getByUsuario(@Param('id') id: string) {
    return await this.activityService.getAllByUser(+id);
  }

  @Post('create')
  async create(@Body() createActivityDto: CreateActivityDto) {
    return await this.activityService.create(createActivityDto);
  }
}
