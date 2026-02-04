import {
  // SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class DashboardGateway {
  // @SubscribeMessage('message')
  // handleMessage(client: any, payload: any): string {
  //   return 'Hello world!';
  // }
  @WebSocketServer()
  server: Server;

  notifyDashboardUpdate() {
    this.server.emit('DASHBOARD_DATA_UPDATED', {
      updatedAt: new Date().toISOString(),
    });
  }
}
