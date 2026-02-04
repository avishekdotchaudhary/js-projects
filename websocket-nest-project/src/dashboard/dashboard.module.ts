import { Module } from '@nestjs/common';
import { DashboardGateway } from './dashboard.gateway';
import { DashboardController } from './dashboard.controller';
import { DashboardCron } from './dashboard.cron';
import { RedisService } from '../redis/redis.service';
import { RedisModule } from '../redis/redis.module';

@Module({
  providers: [DashboardGateway, DashboardCron, RedisService],
  controllers: [DashboardController],
  imports: [RedisModule],
})
export class DashboardModule {}
