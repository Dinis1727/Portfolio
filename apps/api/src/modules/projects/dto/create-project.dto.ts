import { ApiProperty } from '@nestjs/swagger'
import { ArrayMaxSize, IsArray, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator'

export class CreateProjectDto {
	@ApiProperty()
	@IsString()
	@MaxLength(200)
	title!: string

	@ApiProperty()
	@IsString()
	@MaxLength(5000)
	description!: string

	@ApiProperty({ required: false })
	@IsUrl({ protocols: ['http', 'https'], require_protocol: true })
	@MaxLength(2048)
	@IsOptional()
	demoUrl?: string

	@ApiProperty({ required: false, type: [String] })
	@IsArray()
	@ArrayMaxSize(30)
	@IsString({ each: true })
	@MaxLength(50, { each: true })
	@IsOptional()
	tags?: string[]
}