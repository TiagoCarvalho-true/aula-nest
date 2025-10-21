import { error } from 'console';
import { HttpException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt'; 


@Injectable()
export class UsersService {
  constructor(private readonly prisma:PrismaService ){}

  async create(createUserDto: CreateUserDto) {
    const hashPassword = await bcrypt.hash(createUserDto.passwordHashed,10);
   // const isMatch = await bcrypt.compare(createUserDto.passwordHashed,hashPassword);
  try{ 
  const  newUser = await this.prisma.user.create({
   data:{
    ...createUserDto,
    passwordHashed:createUserDto.passwordHashed=hashPassword
   },
   select:{
    name:true,
    email:true,

   }
   })
 return newUser;
}
catch(error) {
    throw new HttpException('Error creating user',500);
}
  }

  findAll() {
    return this.prisma.user.findMany({
    select:{name:true, email:true}
    });
  }

   async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where:{id}, 
      select:{name:true,email:true, Tasks:true}
    })
  if(user) return user;
  throw new HttpException('Error creating user',500);
 
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
  try{
    const findUser= await this.prisma.user.findFirst({
      where:{id:id}
    })

      const user = await this.prisma.user.update({
      where:{id:findUser.id},
      data:{
        name:updateUserDto.name ? updateUserDto.name : findUser.name,
        email:updateUserDto.email ? updateUserDto.email:findUser.email,
        passwordHashed:updateUserDto.passwordHashed ? await bcrypt.hash(updateUserDto.passwordHashed,10) : findUser.passwordHashed
      },
      select:{name:true,email:true}
    })
    return user;
  }catch(error){
    console.log(error)
    throw new HttpException('Error updating user',500);
  }
  }
  async remove(id: number) {
   try {
     const findUser = this.prisma.user.findFirst({
      where:{id:id}
     })
     if(!findUser){  throw new HttpException('User not found',404);}
     await this.prisma.user.delete({
      where:{id},
    })
    return {
      message:'User deleted successfully'
    };
    
   }catch(error){
    console.log(error)
    throw new HttpException('Error deleting user',500);
   }
  }
}
