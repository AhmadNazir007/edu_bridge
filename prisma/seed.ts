import { PrismaClient } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";

const prisma = new PrismaClient();

async function main() {
    console.log("Seeding database...");

    const consultantsData = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../src/data/consultants.json"), "utf8")
    );
    const servicesData = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../src/data/services.json"), "utf8")
    );

    for (const c of consultantsData) {
        // Create User first
        const user = await prisma.user.upsert({
            where: { email: `${c.id}@edubridge.demo` }, // Mock email
            update: {},
            create: {
                id: c.id,
                email: `${c.id}@edubridge.demo`,
                password: "password123", // Default for demo
                name: c.name,
                avatar: c.avatar,
                role: "CONSULTANT",
            },
        });

        // Create Consultant profile
        await prisma.consultant.upsert({
            where: { userId: user.id },
            update: {},
            create: {
                id: c.id,
                userId: user.id,
                specialty: c.specialty,
                rating: c.rating,
                reviewCount: c.reviewCount,
                bio: c.bio,
                location: c.location,
                languages: c.languages?.join(";"),
                countries: c.countries?.join(";"),
                universities: c.universities?.join(";"),
            },
        });
    }

    for (const s of servicesData) {
        await prisma.service.create({
            data: {
                id: s.id,
                consultantId: s.consultantId,
                title: s.title,
                description: s.description,
                price: s.price,
                duration: s.duration,
                type: s.type,
            },
        });
    }

    console.log("Seeding complete!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
