import { Module } from '@nestjs/common';

import { AppService } from './app.service';
import { AppController } from './app.controller';
import { BoardModule } from './core/board/board.module';
import { DrizzleModule } from './db/drizzle/drizzle.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './core/users/users.module';
import { AuthModule } from './core/auth/auth.module';
import { JwtAuthGuard } from './shared/guards/jwt-auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { TaskModule } from './core/task/task.module';
import { TaskEventsModule } from './core/task-events/task-events.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BoardModule,
    DrizzleModule,
    UsersModule,
    AuthModule,
    TaskModule,
    TaskEventsModule,
  ],
  controllers: [AppController],
  providers: [{ provide: APP_GUARD, useClass: JwtAuthGuard }, AppService],
})
export class AppModule {}
