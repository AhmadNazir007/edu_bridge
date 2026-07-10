import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

export const SESSION_COOKIE_NAME = "edu_bridge_session";

type SessionPayload = {
    userId: string;
    role: string;
    exp: number;
};

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function getAuthSecret() {
    return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "edu-bridge-dev-secret-change-me";
}

function base64UrlEncode(value: string | Buffer) {
    return Buffer.from(value).toString("base64url");
}

function base64UrlDecode(value: string) {
    return Buffer.from(value, "base64url").toString("utf8");
}

function sign(value: string) {
    return crypto.createHmac("sha256", getAuthSecret()).update(value).digest("base64url");
}

export async function hashPassword(password: string) {
    const salt = crypto.randomBytes(16).toString("base64url");
    const derivedKey = await new Promise<Buffer>((resolve, reject) => {
        crypto.scrypt(password, salt, 64, (error, key) => {
            if (error) reject(error);
            else resolve(key);
        });
    });

    return `scrypt$${salt}$${derivedKey.toString("base64url")}`;
}

export async function verifyPassword(password: string, storedPassword: string) {
    if (!storedPassword.startsWith("scrypt$")) {
        return password === storedPassword;
    }

    const [, salt, storedKey] = storedPassword.split("$");
    if (!salt || !storedKey) return false;

    const derivedKey = await new Promise<Buffer>((resolve, reject) => {
        crypto.scrypt(password, salt, 64, (error, key) => {
            if (error) reject(error);
            else resolve(key);
        });
    });

    const storedBuffer = Buffer.from(storedKey, "base64url");
    return storedBuffer.length === derivedKey.length && crypto.timingSafeEqual(storedBuffer, derivedKey);
}

export function createSessionToken(payload: Omit<SessionPayload, "exp">) {
    const session: SessionPayload = {
        ...payload,
        exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
    };
    const encodedPayload = base64UrlEncode(JSON.stringify(session));
    return `${encodedPayload}.${sign(encodedPayload)}`;
}

export function verifySessionToken(token?: string) {
    if (!token) return null;

    const [encodedPayload, signature] = token.split(".");
    if (!encodedPayload || !signature || sign(encodedPayload) !== signature) {
        return null;
    }

    try {
        const payload = JSON.parse(base64UrlDecode(encodedPayload)) as SessionPayload;
        if (!payload.userId || !payload.role || payload.exp < Math.floor(Date.now() / 1000)) {
            return null;
        }

        return payload;
    } catch {
        return null;
    }
}

export async function setSessionCookie(user: { id: string; role: string }) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, createSessionToken({ userId: user.id, role: user.role }), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: SESSION_MAX_AGE_SECONDS,
    });
}

export async function clearSessionCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const session = verifySessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value);
    if (!session) return null;

    return prisma.user.findUnique({
        where: { id: session.userId },
        select: {
            id: true,
            email: true,
            name: true,
            avatar: true,
            role: true,
        },
    });
}
