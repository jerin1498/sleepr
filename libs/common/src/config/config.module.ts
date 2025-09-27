import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule, ConfigService } from '@nestjs/config';
import {configSchema} from './config.schema';

@Module({
    imports: [
        NestConfigModule.forRoot({
            validationSchema: configSchema
        })
    ], // load any config variable in memory and read any dot env file 
    exports: [ConfigService],
    providers: [ConfigService]
})
export class ConfigModule {};
