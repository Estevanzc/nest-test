import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import type { Job } from './job';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { PositiveIdPipe } from './pipes/positive-id.pipe';

@Controller('jobs')
export class JobsController {

    constructor(private readonly jobService: JobsService){}

    @Get()
    findAll(@Query("company") company?: string): Job[] {
        return this.jobService.findAll(company)
    }

    @Get(":id")
    findOne(@Param("id", ParseIntPipe, PositiveIdPipe) id: number): Job {
        return this.jobService.findOne(id)
    }

    @Post()
    create(@Body() createJobDto: CreateJobDto): void {
        this.jobService.create(createJobDto)
    }
}
