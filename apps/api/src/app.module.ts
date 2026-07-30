import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from './common/http/http.module.js';
import { configuration, validate } from './config/index.js';
import { HealthModule } from './health/health.module.js';
import { OtpModule } from './otp/otp.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      envFilePath: ['.env'],
      load: [configuration],
      validate,
    }),
    HttpModule,
    HealthModule,
    OtpModule,
  ],
})
export class AppModule {}
