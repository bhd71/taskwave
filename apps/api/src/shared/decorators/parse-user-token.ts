import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import jwt from 'jsonwebtoken';

export type UserTokenPayload = {
    sub?: string;
    username?: string;
};

export const ParseUserToken = createParamDecorator<unknown, UserTokenPayload>(
    (_data, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest();
        const authHeader = request.headers?.authorization ?? '';
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

        if (!token) {
            throw new UnauthorizedException('Missing authorization token');
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new UnauthorizedException('JWT secret not configured');
        }

        try {
            return jwt.verify(token, secret) as UserTokenPayload;
        } catch {
            throw new UnauthorizedException('Invalid authorization token');
        }
    },
);