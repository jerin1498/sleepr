import { Module } from '@nestjs/common';
import { ResverationsService } from './resverations.service';
import { ResverationsController } from './resverations.controller';
import { DatabaseModule } from '@app/common';
import { ResverationRepository } from './resverations.repository';
import { ResverationDocument, ResverationSchema } from './models/resveration.schema';
import { LoggerModule } from '@app/common';

@Module({
  imports: [
    DatabaseModule, DatabaseModule.forFeature([
      {name: ResverationDocument.name, schema: ResverationSchema}
    ]),
    LoggerModule
  ],
  controllers: [ResverationsController],
  providers: [ResverationsService, ResverationRepository],
})
export class ResverationsModule {}
