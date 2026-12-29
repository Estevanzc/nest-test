import { Injectable, NotFoundException } from '@nestjs/common';
import type { Job } from './job';
import { CreateJobDto } from './dto/create-job.dto';

@Injectable()
export class JobsService {

    private lastIdx = 3
    private readonly jobs: Job[] = [
        {
            id: 1,
            title: "title 1",
            company: "company 1",
            description: "desc 1"
        },
        {
            id: 2,
            title: "title 2",
            company: "company 2",
            description: "desc 2"
        },
        {
            id: 3,
            title: "title 3",
            company: "company 3",
            description: "desc 3"
        },
    ]

    findAll(company?: string): Job[] {
        if (company === undefined) {
            return this.jobs
        }
        return this.jobs.filter(job => job.company == company)
    }

    findOne(id: number): Job {
        const job = this.jobs.find(job => job.id == id)
        if (!job) {
            throw new NotFoundException("Job not found")
        }
        return job
    }

    create({ title, company, description }: CreateJobDto): Job {
        const job = {
            id: this.lastIdx + 1,
            title, company, description
        }
        this.jobs.push(job)
        this.lastIdx++
        return job
    }
}
