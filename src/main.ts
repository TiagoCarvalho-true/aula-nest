import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { ValidationPipe } from '@nestjs/common';
/*
app.module responsável por importar os outros módulos
app.controller responsável por receber as requisições http e enviar as repostas ou seja ele pode pegar a logica de serviço e enviar a resposta
app.service responsável por fazer a logica de serviço 
*/
async function bootstrap() {
  const app = await NestFactory.create(AppModule, );
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,// se for true ele vai ignorar os dados que não estiverem no dto
    forbidNonWhitelisted:true,// se for true ele vai retornar um erro se tiver dados que não estiverem no dto
    transform:true,// se for true ele vai transformar os dados que estiverem no dto

  }))
  await app.listen(3333);
}
bootstrap();
