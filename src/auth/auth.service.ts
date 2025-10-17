import { Injectable, NotFoundException, forwardRef } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Inject } from '@nestjs/common/decorators';
import { UsuarioService } from 'src/usuario/usuario.service';
import { Usuario } from 'src/usuario/entities/usuario.entity';
import { CredentialDto } from 'src/usuario/dto/credential.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsuarioService))
    private readonly userService: UsuarioService,
    private readonly jwtService: JwtService,
  ) {}

  async generateJWT(user: CredentialDto): Promise<string> {
    return this.jwtService.signAsync({ user });
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  async comparePassword(
    newPassword: string,
    passwordHash: string,
  ): Promise<boolean> {
    try {
      if (
        !passwordHash.startsWith('$2b$') &&
        !passwordHash.startsWith('$2a$')
      ) {
        return newPassword === passwordHash;
      }
      return await bcrypt.compare(newPassword, passwordHash);
    } catch (error) {
      console.error('Error al comparar paassword', error);
      return false;
    }
  }

  async validateUser(username: string, password: string) {
    const findUser = await this.userService.findByEmail(username);
    if (!findUser) {
      throw new NotFoundException('No se encontró el usuario');
    }
    if (!this.comparePassword(password, findUser.password)) {
      throw new NotFoundException('No se encontró el usuario');
    }
    return findUser;
  }

  async refreshToken(token: string) {
    console.log('refresh token', process.env.JWT_SECRET);
    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });
      const newToken = this.jwtService.sign({ email: decoded.user.email });
      return { success: true, token: newToken };
    } catch (error) {
      console.log('error', error);
      throw new Error('Invalid token');
    }
  }
}
