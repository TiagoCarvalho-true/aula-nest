import { UpdateUserDto } from './../users/dto/update-user.dto';
import { CreateUserDto } from './../users/dto/create-user.dto';
import { Injectable, Body, HttpException, HttpStatus, NotFoundException,Query} from '@nestjs/common';
import { RandomUUIDOptions } from 'crypto';
import * as crypto from 'crypto';
import { TasksController } from './tasks.controller';
import { error } from 'console';
import { Task } from './entities/task.entity';
import {TaskCreateDto} from './dto/create-task.dto' 
import {TaskUpdateDto} from  './dto/update.dto'
import { PrismaService } from 'src/prisma/prisma.service';
import { PaginationDto } from 'src/common/dto/pagination.dto';
 
@Injectable()
export class TasksService {
   constructor(private prisma:PrismaService){}

  async getAll(paginationDto?:PaginationDto){
   const { limit=10 , offset=0 } = paginationDto;

      const findTasksAll= await this.prisma.task.findMany(
         {
            take:limit,
            skip:offset,
            orderBy:{createdAt:'desc'}
         }
      );
   
      return findTasksAll;
      }

   async findOne(id:number){ 
      const task = await this.prisma.task.findUnique({
         where:{id},
      });
      if (task?.name){return task}
   
       throw new HttpException('Task not found', HttpStatus.NOT_FOUND)
}
 async create(taskCreateDto:TaskCreateDto){

  const newTask= await this.prisma.task.create({
      data:{
         name:taskCreateDto.name,
         description:taskCreateDto.description,
         completed:false,
         userId:taskCreateDto.userId
      }
   });
 
  return newTask;
}

   async update(id:number, taskUpdateDto:TaskUpdateDto){

  try{
    const findTask = await this.prisma.task.findFirst({
      where:{id:id}
   })
   if(!findTask){
      throw new HttpException('task not found', HttpStatus.NOT_FOUND)
   } 

   const updatedTask= await this.prisma.task.update({
      where:{id:findTask.id},
      data:{
       
      name:taskUpdateDto?.name ? taskUpdateDto.name:findTask.name,
      description:taskUpdateDto?.description ? taskUpdateDto.description:findTask.description,
      completed:taskUpdateDto?.completed ? taskUpdateDto.completed:findTask.completed

      }
   })
   return updatedTask;
  }catch(error){
      console.log(error)
      throw new HttpException('Error updating task', HttpStatus.BAD_REQUEST)
     
  }

}
 async delete(id:number){
    try{
         const findTask =  await this.prisma.task.findFirst({
         where:{id:id}
      })
      if(!findTask){
         throw new HttpException( 'task nao exite nao tem como apagar algo que nao existe', HttpStatus.NOT_FOUND)
      }
      const deleteTask=  await this.prisma.task.delete({
         where:{id:findTask.id},
         
      })
      return {message:'task deleted successfully'}
    }catch(erro){
       console.log(error)
      throw new HttpException('Error deleting task', HttpStatus.INTERNAL_SERVER_ERROR)
     
    }
  }
}
