/*
import { IsBoolean, IsOptional, IsString } from "class-validator"
export class TaskUpdateDto{
    @IsString({message:'name must be a string'})
    @IsOptional()
    readonly name?:string
    @IsString({message:'name must be a string'})
    @IsOptional()
    readonly description?:string
    @IsBoolean({message:'name must be a string'})
    @IsOptional()
    readonly completed?:boolean

}*/ 
import {PartialType} from '@nestjs/mapped-types'
import { TaskCreateDto } from './create-task.dto';
import { IsBoolean, IsOptional, IsString } from 'class-validator';
export class TaskUpdateDto extends PartialType(TaskCreateDto){

    @IsBoolean({message:'name must be a string'})
    @IsOptional()
    readonly completed?:boolean
}