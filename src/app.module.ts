import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }),

  MongooseModule.forRoot(
    process.env.MONGODB_URI || 'mongodb://localhost:27017/foodshare_nepal',
  ), UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
