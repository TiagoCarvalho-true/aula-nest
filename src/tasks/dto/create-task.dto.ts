import {IsNotEmpty, IsString, MinLength } from 'class-validator' 

export  class TaskCreateDto{
    @IsString({message:'name must be a string'})
    @MinLength(5, {message:'name must be at least 5 characters long'})
    @IsNotEmpty({message:'name is required'})
    readonly name:string

    @IsString({message:'description must be a string'})
    @IsNotEmpty({message:'description is required'})
    readonly description:string 
    @IsNotEmpty({message:'userId is required'})
    readonly userId:number
}