import { Type } from "class-transformer";
import { IsNumber, IsOptional,Max, Min } from "class-validator";

export  class PaginationDto{
    @IsNumber()
    @Type(()=>Number)
    @IsOptional()
    @Min(3)
    @Max(50)
  limit:number;
    @IsOptional()
    @IsNumber()
    @Min(0)
    @Type(()=>Number)
  offset:number
}