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
import { UserRolService } from './usuario_rol.service';

@Controller('user_rol')
export class UserRolController {
  constructor(private readonly userRolService: UserRolService) {}
}
