import { NestFactory } from '@nestjs/core';
import { APP_LOGGER, AppModule } from './app.module';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix("api")
  // app.enableVersioning({type: VersioningType.URI, defaultVersion: "1"}) // add "v1 after /api"

  app.useGlobalPipes(new ValidationPipe({whitelist: true}))

  const configService = app.get(ConfigService)
  const port = configService.getOrThrow<number>("PORT")
  await app.listen(port);

  const logger = app.get<Logger>(APP_LOGGER)
  logger.log("Server listening at " + await app.getUrl())
}
void bootstrap();
