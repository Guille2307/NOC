import { CronService } from './cron/cron-service';

export class ServerApp {
  public static start() {
    console.log('Server is starting...');
    CronService.createJob('*/5 * * * * *', () => {});
  }
}
