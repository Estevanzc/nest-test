import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import type { Job } from './job';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {

    constructor(private readonly jobService: JobsService){}

    @Get()
    findAll(@Query("company") company?: string): Job[] {
        return this.jobService.findAll(company)
    }

    @Get(":id")
    findOne(@Param("id") id: string): Job {
        return this.jobService.findOne(Number(id))
    }

    @Post()
    create(@Body() job: Omit<Job, "id">): void {
        this.jobService.create(job)
    }
}
