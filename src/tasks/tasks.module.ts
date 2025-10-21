import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';

import { PrismaModule } from 'src/prisma/prisma.module';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Module({
  imports:[PrismaModule],
  controllers:[TasksController],
  providers: [TasksService]
})
export class TasksModule {}
