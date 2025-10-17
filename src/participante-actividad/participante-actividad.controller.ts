import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ParticipanteActividadService } from './participante-actividad.service';

@Controller('participante')
export class ParticipanteActividadController {
  constructor(private readonly service: ParticipanteActividadService) {}

  @Get('actividad/:id')
  async obtenerPorActividad(@Param('id') id: string) {
    return await this.service.findByActividad(+id);
  }

  @Get('usuario/:id')
  async obtenerPorUsuario(@Param('id') id: string) {
    return await this.service.findByUsuario(+id);
  }

  @Post('invitar')
  async invitar(@Body() body: any) {
    return await this.service.invitarParticipante(
      body.actividad_id,
      body.usuario_id,
      body.invitado_por,
      body.permisos,
    );
  }

  @Patch(':id/aceptar')
  async aceptar(@Param('id') id: string) {
    return await this.service.aceptarInvitacion(+id);
  }

  @Patch(':id/rechazar')
  async rechazar(@Param('id') id: string) {
    return await this.service.rechazarInvitacion(+id);
  }

  @Patch(':id/permisos')
  async actualizarPermisos(@Param('id') id: string, @Body() permisos: any) {
    return await this.service.actualizarPermisos(+id, permisos);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: string) {
    return await this.service.eliminarParticipante(+id);
  }
}
