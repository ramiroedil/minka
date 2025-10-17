import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';
import { join } from 'path';

require('dotenv').config();
export const getDatabaseDataSourceOptions = ({
  port,
  host,
  username,
  database,
  password,
}): DataSourceOptions => {
  return {
    type: 'mysql',
    port,
    host,
    username,
    database,
    password: password,
    entities: [join(__dirname, '../', '**', '*.entity.{ts,js}')],
  };
};

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '3306'),
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [join(__dirname, '../', '**', '*.entity.{ts,js}')],
  synchronize: false, // en producción debe ser false
  logging: true, // muestra las consultas SQL en la consola
  extra: {
    charset: 'utf8mb4', // soporte completo para UTF-8
  },
};

export const DatabaseSource = new DataSource({
  ...getDatabaseDataSourceOptions(typeOrmConfig as any),
});
