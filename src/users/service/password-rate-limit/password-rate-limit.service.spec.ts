import { Test, TestingModule } from '@nestjs/testing';
import { PasswordRateLimitService } from './password-rate-limit.service.js';

describe('PasswordRateLimitService', () => {
  let service: PasswordRateLimitService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PasswordRateLimitService],
    }).compile();

    service = module.get<PasswordRateLimitService>(PasswordRateLimitService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
