import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PasswordRateLimitService } from '../../service/password-rate-limit/password-rate-limit.service.js';

@Injectable()
export class PasswordRateLimitMiddlewareMiddleware implements NestMiddleware {
  constructor(private passwordRateLimitService: PasswordRateLimitService) {}

  use(req: Request, res: Response, next: NextFunction) {

    // Get the authenticated user's ID where available.
    // The email fallback is suitable only when the endpoint
    // independently verifies the user's identity.
    const user = req.body.email;

    if (!user) {
      throw new HttpException(
        'User identification is required',
        HttpStatus.BAD_REQUEST
      );
    }

    // Checking whether the user has reached the limit
    const isAllowed = this.passwordRateLimitService.canChangePassword(user);

    if (!isAllowed) {
      throw new HttpException(
        'You have exceeded the maximum of 3 password changes. Please try again after 4 hours.',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    next();
  }
}
