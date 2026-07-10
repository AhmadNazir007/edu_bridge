# edu_bridge

edu_bridge is a Next.js marketplace for study abroad, visa, and admissions consulting. Students can browse consultants, create accounts, book sessions, and track bookings. Consultants apply for approval, then log in to manage their dashboard. Admin users review consultant applications and manage approved consultants.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Prisma ORM
- PostgreSQL database
- Tailwind CSS / shadcn-style UI components
- HTTP-only signed session cookies

## Main Flows

### Student

1. Sign up at `/student/register`.
2. Log in at `/student/login`.
3. Search consultants at `/student/search`.
4. View a consultant profile at `/student/profile/[id]`.
5. Book a session.
6. View bookings at `/student/bookings`.

### Consultant

1. Apply at `/consultant/apply`.
2. Enter account credentials during the application.
3. Wait for admin approval.
4. After approval, log in from `/student/login`.
5. Approved consultants are redirected to `/consultant/dashboard`.

### Admin

1. Log in from `/student/login`.
2. Admin users are redirected to `/admin/dashboard`.
3. Review pending consultant applications.
4. Approve consultant applications.
5. Remove active consultants when needed.

## Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
AUTH_SECRET="replace-with-a-long-random-secret"

ADMIN_EMAIL="admin@edubridge.local"
ADMIN_PASSWORD="Admin12345!"
ADMIN_NAME="Edu Bridge Admin"
```

Generate a strong `AUTH_SECRET` with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Do not commit `.env`.

## Install And Run

Install dependencies:

```powershell
npm install
```

Generate Prisma client:

```powershell
npx prisma generate
```

Seed demo consultants, services, and the admin user:

```powershell
npx prisma db seed
```

Start the development server:

```powershell
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Demo Accounts

After running the seed command, an admin user is created from your `.env` values.

Default local admin:

```txt
Email: admin@edubridge.local
Password: Admin12345!
```

Seeded consultant demo users use emails like:

```txt
c1@edubridge.demo
c2@edubridge.demo
```

Their seeded password is:

```txt
password123
```

## Useful Commands

Run production build:

```powershell
npm run build
```

Run lint:

```powershell
npm run lint
```

Open Prisma Studio:

```powershell
npx prisma studio
```

## API Overview

Authentication:

- `POST /api/student/register`
- `POST /api/student/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Consultants:

- `GET /api/consultants`
- `GET /api/consultants/[id]`
- `POST /api/consultant/apply`

Bookings:

- `GET /api/bookings`
- `POST /api/bookings`

Admin:

- `GET /api/admin/applications`
- `POST /api/admin/applications/[id]/approve`
- `DELETE /api/admin/consultants/[id]`

Admin API routes require an authenticated user with role `ADMIN`.

## Notes

- There is one login page for all roles: `/student/login`.
- Role-based redirects happen after login.
- Consultant accounts are created during application submission, but remain `STUDENT` until admin approval.
- Passwords are hashed with Node `crypto.scrypt`.
- Sessions are stored as signed HTTP-only cookies.
