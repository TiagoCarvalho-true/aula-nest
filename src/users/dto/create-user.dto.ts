import {IsEmail, IsNotEmpty, IsString, IsStrongPassword, MaxLength, MinLength} from 'class-validator'

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name :string;
  @IsStrongPassword({
   minLength:6,
   minLowercase:1,
   minUppercase:1,
   minNumbers:1,
   minSymbols:1
  })
  passwordHashed:  string;
  @IsEmail()
  email:string ;  

}

