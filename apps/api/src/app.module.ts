import { Module } from '@nestjs/common'
import { APP_GUARD } from '@nestjs/core'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { ProjectsModule } from './modules/projects/projects.module'
import { PrismaModule } from './modules/prisma/prisma.module'
import { ContactModule } from './modules/contact/contact.module'

@Module({
	imports: [
		// Per client IP; see TRUST_PROXY_HOPS in main.ts when running behind a proxy.
		ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),
		PrismaModule,
		ProjectsModule,
		ContactModule
	],
	providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }]
})
export class AppModule {}
