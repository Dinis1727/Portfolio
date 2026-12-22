import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { ApiBearerAuth } from '@nestjs/swagger'
import { AdminTokenGuard } from '../../common/admin-token.guard'
import { ProjectsService } from './projects.service'
import { CreateProjectDto } from './dto/create-project.dto'

@Controller('projects')
export class ProjectsController {
	constructor(private service: ProjectsService) {}

	@Get()
	list() {
		return this.service.list()
	}

	@Post()
	@UseGuards(AdminTokenGuard)
	@ApiBearerAuth()
	create(@Body() dto: CreateProjectDto) {
		return this.service.create(dto)
	}
}