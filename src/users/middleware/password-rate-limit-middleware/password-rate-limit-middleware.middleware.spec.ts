import { PasswordRateLimitMiddlewareMiddleware } from './password-rate-limit-middleware.middleware.js';

describe('PasswordRateLimitMiddlewareMiddleware', () => {
  it('should be defined', () => {
    expect(new PasswordRateLimitMiddlewareMiddleware()).toBeDefined();
  });
});
