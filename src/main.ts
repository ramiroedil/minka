import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createDatabaseIfNotExists } from './database/create-database';

async function bootstrap() {
  await createDatabaseIfNotExists();
  const app = await NestFactory.create(AppModule);
  app.enableCors(); //crosspoliocy enabled
  await app.listen(3000); // para ngrok
  //await app.listen(3000, '0.0.0.0'); //para conexiones en red local
  // ngrok http PORT  <- para exponer su servidor a la red
  //localhost:3000 para solicitar los datos en local
  //(la url dada por ngrok):3000 <-para solicitar los datos en su servidor en la red no olvidar el https o http
}
bootstrap();
