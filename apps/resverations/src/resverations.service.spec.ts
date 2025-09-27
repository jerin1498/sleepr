import { Test, TestingModule } from '@nestjs/testing';
import { ResverationsService } from './resverations.service';

describe('ResverationsService', () => {
  let service: ResverationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResverationsService],
    }).compile();

    service = module.get<ResverationsService>(ResverationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
