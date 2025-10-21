import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseInterceptors } from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { TaskCreateDto } from "./dto/create-task.dto";
import { TaskUpdateDto } from "./dto/update.dto";
import { PaginationDto } from "src/common/dto/pagination.dto";
import { LoggerInterceptor } from "src/interceptors/logger.interceptor";
import { BodyCreateTaksInterceptor } from "src/interceptors/body-create-task.interceptor";
import { AddHeadederInterceptor } from "src/interceptors/add-header.interceptor";

@Controller('tasks')

export class TasksController{
 constructor( private readonly tasksService:TasksService){}
  @Get()
  @UseInterceptors(LoggerInterceptor)
  @UseInterceptors(AddHeadederInterceptor)
  findAllTasks(@Query() paginationDto:PaginationDto){
    return this.tasksService.getAll(paginationDto)
  }
  @Get(':id')
  findOneTask(@Param('id', ParseIntPipe)id:number ){
    console.log(id)
    return this.tasksService.findOne(id)
  }
  @Post()
  @UseInterceptors(BodyCreateTaksInterceptor)
  createTask(@Body() taskCreateDto:TaskCreateDto){
    console.log('Received task:', taskCreateDto)
    return this.tasksService.create(taskCreateDto)
}

   @Patch(':id')
   updateTask(@Param('id', ParseIntPipe)id:number, @Body() taskUpdateDto:TaskUpdateDto){
   return  this.tasksService.update(id,taskUpdateDto)
}
  @Delete(':id')
  deleteTask(@Param('id', ParseIntPipe)id:number){
 
   return this.tasksService.delete(id)
}
 }