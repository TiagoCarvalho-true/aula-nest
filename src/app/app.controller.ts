import { CreateUserDto } from './../users/dto/create-user.dto';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('test')
  gestTest():string{
    return 'testando rota'
  }
  @Post('create-test')
   createUser():string{
     return 'rota de cria user funcionando'
   }
}
