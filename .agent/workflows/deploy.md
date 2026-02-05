---
description: How to deploy the edu_bridge application to Vercel
---

# Deploying to Vercel

### Step 1: Connect your Repository
1. Push your code to GitHub.
2. Go to the [Vercel Dashboard](https://vercel.com/new).
3. Import your `edu_bridge` repository.

### Step 2: Configure Environment Variables
Add your `DATABASE_URL` in the **Environment Variables** section of the Vercel project settings.

### Step 3: Deployment
1. Click **Deploy**.
2. Vercel will install dependencies (including `prisma generate`) and build your application.

### Step 4: Post-Deployment
Run migrations if you switched to PostgreSQL:
```bash
npx prisma db push
```
