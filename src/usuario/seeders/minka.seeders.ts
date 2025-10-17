import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from 'src/rol/entities/rol.entity';
import axios from 'axios';
import { Usuario } from '../entities/usuario.entity';
import { UserRol } from 'src/usuario_rol/entities/usuario_rol.entity';
import { Actividad } from 'src/activity/entities/activity.entity';
import { Documento } from 'src/storage/entities/document.entity';
import { Notificacion } from 'src/notifications/entities/notifications.entity';
import { CreateUsuarioDto } from '../dto/create-user.dto';
import { CreateRolDto } from 'src/rol/dto/create-rol.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class MinkaSeeder implements OnModuleInit {
  constructor(
    @InjectRepository(Usuario)
    private userRepository: Repository<Usuario>,
    @InjectRepository(Rol)
    private rolRepository: Repository<Rol>,
    @InjectRepository(UserRol)
    private userRolRepository: Repository<UserRol>,
    @InjectRepository(Actividad)
    private orientedRepository: Repository<Actividad>,
    @InjectRepository(Documento)
    private placeRepository: Repository<Documento>,
    @InjectRepository(Notificacion)
    private modalityRepository: Repository<Notificacion>,
  ) {}

  async onModuleInit() {
    console.log('init seed database.');
    console.log('start to load users.');

    const users = [
      {
        nombre: 'Andres',
        paterno: 'Calderon',
        materno: 'Vertiz',
        email: 'andres.calderon@minedu.gob.bo',
        password: '123456',
        telefono: '69715510',
      },
      {
        nombre: 'Juan',
        paterno: 'Perez',
        materno: 'Lopez',
        email: 'juan.perez@gmail.com',
        password: '123456',
        telefono: '69715511',
      },
      {
        nombre: 'Maria',
        paterno: 'Gomez',
        materno: 'Lopez',
        email: 'maria.gomez@gmail.com',
        password: '123456',
        telefono: '69715512',
      },
      {
        nombre: 'Luis',
        paterno: 'Gomez',
        materno: 'Lopez',
        email: 'luis.gomez@gmail.com',
        password: '123456',
        telefono: '69715513',
      },
      {
        nombre: 'Luisa',
        paterno: 'Gomez',
        materno: 'Lopez',
        email: 'luisa.gomez@gmail.com',
        password: '123456',
        telefono: '69715514',
      },
      {
        nombre: 'Edil',
        paterno: 'Rosales',
        materno: 'Zambrana',
        email: 'edil.rosales@gmail.com',
        password: '123456',
        telefono: '69715515',
      },
    ];

    await new Promise((resolve) => setTimeout(resolve, 1000));

    for (const user of users) {
      const userExist = await this.userRepository.findOne({
        where: {
          email: user.email,
        },
      });
      if (!userExist) {
        const dto = new CreateUsuarioDto();
        dto.nombre = user.nombre;
        dto.paterno = user.paterno;
        dto.materno = user.materno;
        dto.email = user.email;
        dto.password = await this.hashPassword(user.password);
        dto.telefono = user.telefono;
        console.log(dto);
        await this.userRepository.save(dto);
      }
    }
    console.log('load users finish.');

    const rols = [
      {
        name: 'ADMINISTRADOR',
      },
      {
        name: 'USUARIO',
      },
    ];

    console.log('start to load rols.');
    await new Promise((resolve) => setTimeout(resolve, 1000));
    for (const rol of rols) {
      const exist = await this.rolRepository.findOneBy({ nombre: rol.name });
      if (!exist) {
        const dto = new CreateRolDto();
        dto.nombre = rol.name;
        console.log('rol created ', rol.name);
        await this.rolRepository.save(dto);
      }
    }
    console.log('load rols finished');

    console.log('admin', process.env.ADMIN_EMAIL);

    if (process.env.ADMIN_EMAIL) {
      console.log(
        'start to assign ADMINISTRADOR rol to ',
        process.env.ADMIN_EMAIL,
      );
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const admin = await this.userRepository.findOneBy({
        email: process.env.ADMIN_EMAIL,
      });

      const adminExist = await this.userRolRepository.findOne({
        where: { usuario_id: admin?.id, rol_id: 1 },
      });

      if (!adminExist) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if (admin) {
          await this.userRolRepository.save({
            usuario_id: admin.id,
            rol_id: 1,
          });
        }
        console.log('rol assigned');
      }
      console.log('seed database finish.');
    }
  }
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }
}
