import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { NotificacionesService } from './notifications.service';

@Controller('notificaciones')
export class NotificacionesController {
  constructor(private readonly service: NotificacionesService) {}

  @Get('usuario/:id')
  async obtenerPorUsuario(@Param('id') id: string) {
    return await this.service.obtenerPorUsuario(+id);
  }

  @Get('usuario/:id/noleidas')
  async obtenerNoLeidas(@Param('id') id: string) {
    return await this.service.obtenerNoLeidas(+id);
  }

  @Get('usuario/:id/accion')
  async obtenerConAccion(@Param('id') id: string) {
    return await this.service.obtenerConAccionRequerida(+id);
  }

  @Get('usuario/:id/invitaciones')
  async obtenerInvitaciones(@Param('id') id: string) {
    return await this.service.obtenerInvitacionesPendientes(+id);
  }

  @Get('usuario/:id/tipo/:tipo')
  async obtenerPorTipo(@Param('id') id: string, @Param('tipo') tipo: string) {
    return await this.service.obtenerPorTipo(+id, tipo);
  }

  @Post()
  async crear(@Body() body: any) {
    return await this.service.crearNotificacion(body);
  }

  @Patch(':id/leer')
  async marcarLeida(@Param('id') id: string) {
    return await this.service.marcarComoLeida(+id);
  }

  @Patch('usuario/:id/leer-todas')
  async marcarTodasLeidas(@Param('id') id: string) {
    return await this.service.marcarTodasComoLeidas(+id);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: string) {
    return await this.service.eliminar(+id);
  }
}

