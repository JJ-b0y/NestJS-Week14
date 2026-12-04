import { Injectable } from '@nestjs/common';

interface IPasswordChange {
  count: number;
  timeStart: number;
  blockExpiry?: number;
}

@Injectable()
export class PasswordRateLimitService {
   
    private readonly maxChanges = 3;

    private readonly passwordChangePeriod = 4 * 60 * 60 * 1000;

    // Store each user's password-change record independently
    private passwordChangeAction = new Map<string, IPasswordChange>();

    canChangePassword(user: string): boolean {

        const record = this.passwordChangeAction.get(user);

        if (!record) {
        return true;
        }

        const currentTime = Date.now();

        // If the user is currently blocked, deny the request
        if (record.blockExpiry && currentTime < record.blockExpiry) {
        return false;
        }

        // If the time period has expired, reset the record and allow the request
        if (currentTime - record.timeStart >= this.passwordChangePeriod) {
        this.passwordChangeAction.delete(user);
        return true;
        }

        // Block the user if the maximum has been reached
        return record.count < this.maxChanges;
    }

    recordSuccessfulChange(user: string): void {

        const currentTime = Date.now();

        const record = this.passwordChangeAction.get(user);

        // Start a new track record if none exists or the old time period expires
        if (!record || currentTime - record.timeStart >= this.passwordChangePeriod) {
        this.passwordChangeAction.set(user, {
            count: 1,
            timeStart: currentTime
        });

        return;
        }

        // KEY LOGIC: Increase the existing user's count
        record.count++;

        // After 3 successful changes, block user for another 4-hour period
        if (record.count === this.maxChanges) {
            record.blockExpiry = currentTime + this.passwordChangePeriod;
        }

        this.passwordChangeAction.set(user, record);
    }
}
