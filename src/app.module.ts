import { Logger, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobsModule } from './jobs/jobs.module';
import { ConfigModule } from '@nestjs/config';
import z from 'zod';

const APP_NAME = "APP_NAME"
export const APP_LOGGER = "APP_LOGGER"

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: z.object({
        PORT: z.coerce.number().int().min(1).default(3000)
      })
    }),
    JobsModule
  ],
  controllers: [AppController],
  providers: [AppService,
    {
      provide: APP_NAME,
      useValue: "Developer Job"
    },
    {
      provide: APP_LOGGER,
      inject: [APP_NAME],
      useFactory: (appName: string) => new Logger(appName)
    }
  ],
})
export class AppModule { }
