import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class ChangeUserPasswordDto {
    @IsEmail({}, {
        message: 'A valid email address is required'
    })
    @IsNotEmpty({
        message: 'Email address is required'
    })
    email: string;

    @IsString()
    @IsNotEmpty({
        message: 'Old password is required'
    })
    oldPassword: string;

    @IsString()
    @IsNotEmpty({
        message: 'New password is required'
    })
    newPassword: string;
}