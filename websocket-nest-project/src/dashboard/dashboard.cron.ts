// dashboard.cron.ts
import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { DashboardGateway } from './dashboard.gateway';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class DashboardCron {
  constructor(
    private readonly redis: RedisService,
    private readonly gateway: DashboardGateway,
  ) {}

  @Cron('*/5 * * * * *') //Cron job runs on every 5 seconds.
  async refreshDashboardData() {
    console.log('Refreshing dashboard data');

    const freshData = await this.fetchEcommerceData();

    await this.redis.set('dashboard:data', JSON.stringify(freshData));

    //Notify Event to web socket
    this.gateway.notifyDashboardUpdate();

    console.log('Dashboard cache updated');
  }

  // TODO Fetch data from database
  private async fetchEcommerceData() {
    return {
      totalSales: Math.floor(Math.random() * 10000),
      orders: Math.floor(Math.random() * 200),
    };
  }
}
