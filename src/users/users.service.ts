import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PasswordRateLimitService } from './service/password-rate-limit/password-rate-limit.service.js';
import { ChangeUserPasswordDto } from './DTO/change-user-password.dto.js';

@Injectable()
export class UsersService {
    constructor(private passwordRateLimitService: PasswordRateLimitService) {}
    
    private fakeUsers = [
        {
            userName: 'Tijani Oluwagbenga Miracle',
            email: 'tijanioluwagbengamiracle@gmail.com',
            password: '123456',
        },
    ];

    changePassword(payload: ChangeUserPasswordDto) {
        const { email, oldPassword, newPassword } = payload;

        const user = this.fakeUsers.find((fakeUser) => fakeUser.email === email);

        if (!user) {
            throw new HttpException(
                'User not found',
                HttpStatus.NOT_FOUND
            );
        }

        const isValidPassword = user.password === oldPassword;

        if (!isValidPassword) {
            throw new HttpException(
                'The old password does not match current password',
                HttpStatus.BAD_REQUEST
            );
        }

        const isSamePassword = user.password === newPassword;

        if (isSamePassword) {
            throw new HttpException(
                'New password must be different from the old password',
                HttpStatus.BAD_REQUEST
            );
        }

        user.password = newPassword;

        this.passwordRateLimitService.recordSuccessfulChange(
            user.password
        );

        return {
            success: true,
            message: 'Password changed successfully'
        };
    }

}
