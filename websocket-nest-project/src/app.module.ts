import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScheduleModule } from '@nestjs/schedule';
import { RedisModule } from './redis/redis.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [ScheduleModule.forRoot(), RedisModule, DashboardModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
