import { AppController } from './app.controller';
import {UserStore} from './store/crud.store'
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule} from '@nestjs/typeorm';
import 'dotenv/config';
import {User} from './users/user.entity'
import { UserModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username:config.get('DB_USER'),
        password:config.get('DB_PASSWORD'),
        database: config.get('DB_DATABASE'),
        autoLoadEntities: true,
        entities:[User],
        synchronize: true,
      }),
    }),
    UserModule,
   AuthModule,


  ],
  controllers: [AppController],
  providers:[UserStore]
 
})
export class AppModule {}
