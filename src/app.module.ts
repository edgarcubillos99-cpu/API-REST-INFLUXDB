import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InfluxService } from './influx/influx.service';
import { InfluxController } from './influx/influx.controller';

@Module({
  imports: [ConfigModule.forRoot()], // cargamos las variables de entorno
  controllers: [AppController, InfluxController],
  providers: [AppService, InfluxService],
})
export class AppModule {}
