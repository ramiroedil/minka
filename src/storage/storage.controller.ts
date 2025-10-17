import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { StorageService } from './storage.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateDocDto } from './dto/create-doc.dto';

@Controller('storage')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Get()
  async findAll() {
    return await this.storageService.findAll();
  }

  @Get('user/:id')
  async findByUser(@Param('id') id: number) {
    return await this.storageService.findByUser(id);
  }

  @Get('activity/:id')
  async findByActivity(@Param('id') id: number) {
    return await this.storageService.findByActivity(id);
  }

  @Post('create/doc')
  @UseInterceptors(FileInterceptor('file'))
  async createDoc(
    @Body() body: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    console.log('boody', body.source);
    console.log('file', file);
    const dto = new CreateDocDto();
    dto.name = file.originalname;
    dto.ruta = file.path;
    dto.tamano = file.size;
    dto.tipo = file.mimetype;
    dto.usuario = body.user_id;
    dto.actividad = body.activity_id;
    return await this.storageService.create(dto);
  }
}
