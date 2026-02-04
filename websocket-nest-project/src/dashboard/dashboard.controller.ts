// dashboard.controller.ts
import { Controller, Get } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly redis: RedisService) {}

  @Get()
  async getDashboardData() {
    const cached = await this.redis.get('dashboard:data');
    return JSON.parse(cached);
  }
}
