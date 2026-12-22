import 'dotenv/config'
import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import { AppModule } from './app.module'
import { ValidationPipe } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

const DEFAULT_CORS_ORIGINS = 'http://localhost:3000,https://dinis-felix.pt'

async function bootstrap() {
	const app = await NestFactory.create<NestExpressApplication>(AppModule)

	// Number of trusted reverse proxies. Keep 0 when clients connect directly:
	// otherwise they could forge X-Forwarded-For and evade the rate limit.
	const proxyHops = Number(process.env.TRUST_PROXY_HOPS || 0)
	if (!Number.isInteger(proxyHops) || proxyHops < 0) {
		throw new Error('TRUST_PROXY_HOPS must be a non-negative integer')
	}
	app.set('trust proxy', proxyHops)

	const origin = (process.env.CORS_ORIGINS || DEFAULT_CORS_ORIGINS)
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean)
	app.enableCors({ origin, methods: ['GET', 'POST'] })
	app.useGlobalPipes(new ValidationPipe({ whitelist: true }))

	const config = new DocumentBuilder()
		.setTitle('Portfolio API')
		.setDescription('Endpoints para projetos, skills e contactos')
		.setVersion('1.0')
		.addBearerAuth()
		.build()
	const document = SwaggerModule.createDocument(app, config)
	SwaggerModule.setup('docs', app, document)

	const port = process.env.PORT || 4000
	await app.listen(port)
	console.log(`API listening on http://localhost:${port}`)
}
bootstrap()