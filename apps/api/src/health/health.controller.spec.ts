import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

describe('HealthController', () => {
  let healthController: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [HealthService],
    }).compile();

    healthController = module.get<HealthController>(HealthController);
  });

  describe('check', () => {
    it('should return status ok', () => {
      const result = healthController.check();

      expect(result.status).toBe('ok');
      expect(result.timestamp).toBeDefined();
    });
  });
});
