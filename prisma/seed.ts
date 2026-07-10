import { PrismaClient } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";
import * as crypto from "crypto";

const prisma = new PrismaClient();

async function hashPassword(password: string) {
    const salt = crypto.randomBytes(16).toString("base64url");
    const derivedKey = await new Promise<Buffer>((resolve, reject) => {
        crypto.scrypt(password, salt, 64, (error, key) => {
            if (error) reject(error);
            else resolve(key);
        });
    });

    return `scrypt$${salt}$${derivedKey.toString("base64url")}`;
}

async function main() {
    console.log("Seeding database...");

    const adminEmail = process.env.ADMIN_EMAIL || "admin@edubridge.local";
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin12345!";
    const adminName = process.env.ADMIN_NAME || "Edu Bridge Admin";

    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {
            name: adminName,
            password: await hashPassword(adminPassword),
            role: "ADMIN",
        },
        create: {
            email: adminEmail,
            password: await hashPassword(adminPassword),
            name: adminName,
            role: "ADMIN",
        },
    });

    console.log(`Admin user ready: ${adminEmail}`);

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
                password: await hashPassword("password123"),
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
        await prisma.service.upsert({
            where: { id: s.id },
            update: {
                consultantId: s.consultantId,
                title: s.title,
                description: s.description,
                price: s.price,
                duration: s.duration,
                type: s.type,
            },
            create: {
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
