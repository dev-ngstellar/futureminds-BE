import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
    @Get()
    getHealth() {
        return {
            status: 'ok',
            message: 'Avadi Marathon 2027 Backend API',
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

    // ✅ DYNAMIC MARATHON EVENT METADATA
    @Get('marathon/config')
    getMarathonConfig() {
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
                categories: [
                    {
                        code: '10 KM',
                        display: '10 KM Run',
                        distance: '10 KM',
                        amount: 600,
                    },
                    {
                        code: '5 KM',
                        display: '5 KM Run',
                        distance: '5 KM',
                        amount: 400,
                    },
                    {
                        code: '3 KM',
                        display: '3 KM Fun Run',
                        distance: '3 KM',
                        amount: 350,
                    },
                ],
            },
        };
    }
}
