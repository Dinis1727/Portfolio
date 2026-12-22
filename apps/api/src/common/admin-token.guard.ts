import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { createHash, timingSafeEqual } from 'node:crypto'
import type { Request } from 'express'

const sha256 = (value: string) => createHash('sha256').update(value).digest()

/** Requires `Authorization: Bearer <ADMIN_API_TOKEN>`. Denies everything when no token is configured. */
@Injectable()
export class AdminTokenGuard implements CanActivate {
	canActivate(context: ExecutionContext): boolean {
		const expected = process.env.ADMIN_API_TOKEN?.trim()
		const header = context.switchToHttp().getRequest<Request>().headers.authorization ?? ''
		const token = /^Bearer (\S+)$/i.exec(header)?.[1]

		// Hashing gives both values the same length, as timingSafeEqual requires.
		if (!expected || !token || !timingSafeEqual(sha256(token), sha256(expected))) {
			throw new UnauthorizedException()
		}
		return true
	}
}
