
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  InternalServerErrorException,
} from '@nestjs/common';

import { Request } from 'express';
import jwt from 'jsonwebtoken';
import { UserRole } from '../decorators/roles.decorator.js';

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: UserRole;
  };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request =
      context.switchToHttp().getRequest<AuthenticatedRequest>();

    const authorization = request.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Token no proporcionado',
      );
    }

    const token = authorization.substring(7);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new InternalServerErrorException(
        'JWT_SECRET no está configurado',
      );
    }

    try {
      const payload = jwt.verify(token, secret);

      if (typeof payload === 'string') {
        throw new Error('Payload inválido');
      }

      const id = Number(payload.sub);
      const role = payload.role;

      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        !['ADMIN', 'VETERINARIO'].includes(String(role)) ||
        typeof payload.email !== 'string'
      ) {
        throw new Error('Credenciales inválidas');
      }

      request.user = {
        id,
        email: payload.email,
        role: role as UserRole,
      };

      return true;
    } catch {
      throw new UnauthorizedException(
        'Token inválido o expirado',
      );
    }
  }
}
