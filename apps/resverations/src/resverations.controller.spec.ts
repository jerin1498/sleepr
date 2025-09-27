import { Test, TestingModule } from '@nestjs/testing';
import { ResverationsController } from './resverations.controller';
import { ResverationsService } from './resverations.service';

describe('ResverationsController', () => {
  let controller: ResverationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResverationsController],
      providers: [ResverationsService],
    }).compile();

    controller = module.get<ResverationsController>(ResverationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
