import { CheckServices } from '../domain/use-cases/checks/check-service';
import { CronService } from './cron/cron-service';

export class ServerApp {
  public static start() {
    console.log('Server is starting...');
    CronService.createJob('*/5 * * * * *', () => {
      const url = 'https://google.com';
      new CheckServices(
        () => console.log(`${url} is up.`),
        (error: string) => console.log(error)
      ).execute(url);
      // new CheckServices().execute('http://localhost:3000');
    });
  }
}
