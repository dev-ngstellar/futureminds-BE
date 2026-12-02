import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { RaceAmount, RaceCategory } from './common/enums/race-category.enum';

@Controller()
export class AppController {
    constructor(private readonly prisma: PrismaService) { }

    @Get()
    getHealth() {
        return {
            status: 'ok',
            message: 'Avadi Marathon Backend API',
            timestamp: new Date().toISOString(),
            version: '1.0.0',
        };
    }

    @Get('health')
    healthCheck() {
        return {
            status: 'healthy',
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
        };
    }

    // ✅ DYNAMIC MARATHON EVENT METADATA (Reads active categories & fees from PostgreSQL)
    @Get('marathon/config')
    async getMarathonConfig() {
        let categories: Array<{
            code: string;
            display: string;
            distance: string;
            amount: number;
            ageLimit?: string | null;
            description?: string | null;
        }> = [];

        try {
            const dbCategories = await this.prisma.raceCategoryConfig.findMany({
                where: { isActive: true },
                orderBy: { sortOrder: 'asc' },
            });

            if (dbCategories && dbCategories.length > 0) {
                categories = dbCategories.map((cat) => ({
                    code: cat.code,
                    display: cat.name,
                    distance: cat.distance,
                    amount: Number(cat.amount),
                    ageLimit: cat.ageLimit,
                    description: cat.description,
                }));
            }
        } catch {
            // Safe fallback if table not migrated yet in an isolated test environment
        }

        if (categories.length === 0) {
            categories = [
                {
                    code: RaceCategory.K_3,
                    display: '3K Run',
                    distance: '3K',
                    amount: RaceAmount.K_3,
                },
                {
                    code: RaceCategory.K_5,
                    display: '5K Run',
                    distance: '5K',
                    amount: RaceAmount.K_5,
                },
                {
                    code: RaceCategory.K_8,
                    display: '8K Run',
                    distance: '8K',
                    amount: RaceAmount.K_8,
                },
            ];
        }

        return {
            status: 'ok',
            data: {
                title: 'Avadi Marathon 2027',
                edition: 'Third Edition',
                organizer: 'Future Minds Foundation',
                tagline: 'Run for a Safer, Healthier Society',
                eventDate: '2027-02-14T05:30:00.000Z',
                eventDateFormatted: 'Sunday, 14 February 2027',
                venue: 'Avadi, Chennai, Tamil Nadu',
                startingTime: '05:30 AM onwards',
                reportingTime: '05:00 AM',
                isRegistrationOpen: true,
                contactPerson: 'Dr. Ramesh Nivash, BE, MBA, MA, MSc',
                categories,
            },
        };
    }
}
