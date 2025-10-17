import { Body, Controller, Get, Param, Post, Put, Delete, Patch } from '@nestjs/common';
import { ActivityService } from './activity.service';
import { CreateActivityDto } from './dto/create-activity.dto';

@Controller('activity')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  async getAll() {
    return await this.activityService.getAll();
  }

  @Get('hoy')
  async obtenerHoy() {
    return await this.activityService.obtenerActividadesHoy();
  }

  @Get('proximas')
  async obtenerProximas() {
    return await this.activityService.obtenerProximas7Dias();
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

  @Get('estado/pendiente')
  async getByEstadoPendiente() {
    return await this.activityService.getAllPendiente();
  }

  @Get('estado/completada')
  async getByEstadoCompletada() {
    return await this.activityService.getAllCompletada();
  }

  @Get('estado/cancelada')
  async getByEstadoCancelada() {
    return await this.activityService.getAllCancelada();
  }

  @Get('estado/proceso')
  async getByEstadoEnProceso() {
    return await this.activityService.getAllEnProceso();
  }

  @Get('creador/:id')
  async getByCreador(@Param('id') id: string) {
    return await this.activityService.getAllByCreador(+id);
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return await this.activityService.getById(+id);
  }

  @Post('create')
  async create(@Body() createActivityDto: CreateActivityDto) {
    return await this.activityService.create(createActivityDto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateActivityDto: any) {
    return await this.activityService.update(+id, updateActivityDto);
  }

  @Patch(':id/estado')
  async cambiarEstado(@Param('id') id: string, @Body() body: any) {
    return await this.activityService.cambiarEstado(+id, body.nuevoEstado);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.activityService.delete(+id);
  }
}
