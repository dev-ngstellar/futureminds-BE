import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@example.com';
    const password = 'admin123'; // Change this!

    // Check if admin exists
    const existingAdmin = await prisma.admin.findUnique({
        where: { email },
    });

    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.admin.create({
            data: {
                email,
                password: hashedPassword,
            },
        });
        console.log('Default admin created');
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);
    } else {
        console.log('Admin already exists');
    }

    // Seed active race categories (non-destructive upsert)
    const activeCategories = [
        {
            code: '3K',
            name: '3K Run',
            distance: '3K',
            amount: 399,
            sortOrder: 1,
            ageLimit: 'Open for all ages (Children below 10 must be accompanied by an adult)',
            description: 'A vibrant 3K community run promoting fitness, active living, and social awareness.',
        },
        {
            code: '5K',
            name: '5K Run',
            distance: '5K',
            amount: 499,
            sortOrder: 2,
            ageLimit: 'Open for ages 12 and above',
            description: 'Designed for runners pushing their stamina, endurance, and community spirit.',
        },
        {
            code: '8K',
            name: '8K Run',
            distance: '8K',
            amount: 599,
            sortOrder: 3,
            ageLimit: 'Open for ages 14 and above',
            description: 'The premier 8K endurance challenge replacing the 10K category for dedicated runners.',
        },
    ];

    await prisma.raceCategoryConfig.updateMany({
        where: { code: { notIn: ['3K', '5K', '8K'] } },
        data: { isActive: false },
    });

    for (const cat of activeCategories) {
        await prisma.raceCategoryConfig.upsert({
            where: { code: cat.code },
            update: {
                name: cat.name,
                distance: cat.distance,
                amount: cat.amount,
                isActive: true,
                sortOrder: cat.sortOrder,
                ageLimit: cat.ageLimit,
                description: cat.description,
            },
            create: {
                ...cat,
                isActive: true,
            },
        });
    }
    console.log('Active RaceCategoryConfig records synced (3K: 399, 5K: 499, 8K: 599)');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
