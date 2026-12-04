import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { PasswordRateLimitService } from './service/password-rate-limit/password-rate-limit.service.js';
import { PasswordRateLimitMiddlewareMiddleware } from './middleware/password-rate-limit-middleware/password-rate-limit-middleware.middleware.js';

@Module({
  controllers: [UsersController],
  providers: [UsersService, PasswordRateLimitService, PasswordRateLimitMiddlewareMiddleware],
  exports: [UsersService, PasswordRateLimitService],
})
export class UsersModule implements NestModule {
  
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(PasswordRateLimitMiddlewareMiddleware).forRoutes({
        path: 'users/change-password',
        method: RequestMethod.PUT,
      });
  };
}
