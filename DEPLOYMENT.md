# 🚀 Deployment Guide

This guide will walk you through deploying the House Task Tracker to Vercel with a Postgres database.

## Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- The code is ready in `/data/workspace/house-tasks`

## Step 1: Create GitHub Repository

### Option A: Using GitHub Web UI

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `house-tasks`
3. Description: `House task tracker with Kanban board - Next.js 14 + TypeScript + Tailwind CSS`
4. Make it public (or private if you prefer)
5. **Do NOT** initialize with README (we already have one)
6. Click "Create repository"

### Option B: Using GitHub CLI

```bash
gh repo create tradefortendies/house-tasks \
  --description "House task tracker with Kanban board" \
  --public \
  --source=/data/workspace/house-tasks \
  --push
```

## Step 2: Push Code to GitHub

After creating the repository on GitHub, run:

```bash
cd /data/workspace/house-tasks

# Add the remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/tradefortendies/house-tasks.git

# Push the code
git branch -M main
git push -u origin main
```

If you have authentication issues, you can use a Personal Access Token (PAT):

```bash
git remote set-url origin https://YOUR_GITHUB_TOKEN@github.com/tradefortendies/house-tasks.git
git push -u origin main
```

## Step 3: Set Up Vercel Postgres Database

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Navigate to **Storage** tab
3. Click **Create Database**
4. Choose **Postgres**
5. Enter a database name (e.g., `house-tasks-db`)
6. Select a region close to your users
7. Click **Create**

## Step 4: Initialize Database Schema

Once your database is created:

1. Go to your database in Vercel Dashboard
2. Click on **Query** tab
3. Copy the contents of `db/schema.sql` from this project
4. Paste into the query editor
5. Click **Run Query**

This will create the tables and seed the initial categories.

## Step 5: Deploy to Vercel

### Option A: Using Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select your `house-tasks` repository
4. Vercel will auto-detect Next.js settings
5. Click **Deploy**

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI if not already installed
npm i -g vercel

# Deploy
cd /data/workspace/house-tasks
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No**
- Project name? `house-tasks`
- Directory? `./`
- Override settings? **No**

## Step 6: Connect Database to Vercel Project

1. In your Vercel project dashboard, go to **Settings** → **Storage**
2. Click **Connect Database**
3. Select your Postgres database created in Step 3
4. Click **Connect**

This will automatically add all necessary environment variables to your project.

## Step 7: Redeploy (if needed)

If you connected the database after the initial deployment:

1. Go to **Deployments** tab
2. Click the three dots on the latest deployment
3. Click **Redeploy**

Or use CLI:
```bash
vercel --prod
```

## Step 8: Access Your Application

Your app will be live at: `https://house-tasks.vercel.app` (or your custom domain)

## 🔒 Security Note

Since this app has no authentication, the URL acts as the security layer. Consider:
- Using a custom domain with an obscure subdomain
- Not sharing the URL publicly
- Adding basic auth if needed (can be done via Vercel middleware)

## 🔄 Continuous Deployment

Once set up, any push to the `main` branch will automatically trigger a new deployment on Vercel.

## 🐛 Troubleshooting

### Database Connection Errors

- Verify environment variables are set in Vercel project settings
- Check that database schema has been properly applied
- Look at deployment logs in Vercel Dashboard

### Build Failures

- Check the build logs in Vercel Dashboard
- Ensure all dependencies are listed in `package.json`
- Verify TypeScript has no type errors locally: `npm run build`

### Can't Access Deployed App

- Check deployment status in Vercel Dashboard
- Look for any errors in the **Deployments** tab
- Check the **Functions** tab for API route errors

## 📝 Environment Variables

The following environment variables are automatically set when you connect Vercel Postgres:

- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NO_SSL`
- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_USER`
- `POSTGRES_HOST`
- `POSTGRES_PASSWORD`
- `POSTGRES_DATABASE`

## ⚡ Performance Tips

1. **Enable Edge Runtime** for API routes (optional)
2. **Use Vercel Analytics** to monitor performance
3. **Enable compression** (automatic with Vercel)
4. **Monitor database queries** in Vercel Dashboard

---

Need help? Check [Vercel Documentation](https://vercel.com/docs) or open an issue on GitHub.
