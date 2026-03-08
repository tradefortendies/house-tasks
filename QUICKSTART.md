# 🚀 Quick Start Guide

Get your House Task Tracker running in minutes!

## ✅ What's Already Done

- ✅ Next.js 14 app created
- ✅ All dependencies installed
- ✅ UI components built (Kanban board, task cards, dialogs)
- ✅ API routes created
- ✅ Database schema prepared
- ✅ Git repository initialized and committed
- ✅ Production-ready code with error handling

## 📋 Next Steps (You Need to Do)

### 1. Create GitHub Repository

**Option A: Automatic (if you have GitHub CLI)**
```bash
cd /data/workspace/house-tasks
./scripts/create-github-repo.sh
```

**Option B: Manual**
1. Go to https://github.com/new
2. Name: `house-tasks`
3. Description: `House task tracker with Kanban board`
4. Public repo
5. **Don't** initialize with README
6. Create repository

Then push:
```bash
cd /data/workspace/house-tasks
git remote add origin https://github.com/tradefortendies/house-tasks.git
git branch -M main
git push -u origin main
```

### 2. Set Up Database

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to **Storage**
3. Create **Postgres** database
4. Once created, go to database → **Query** tab
5. Copy/paste contents of `db/schema.sql`
6. Run the query to create tables and seed categories

### 3. Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your `house-tasks` repository from GitHub
3. Vercel auto-detects Next.js settings
4. Deploy!

### 4. Connect Database

1. In Vercel project → **Settings** → **Storage**
2. Connect your Postgres database
3. Environment variables are added automatically
4. Redeploy if needed

### 5. Test Your App

Visit your Vercel URL and:
- ✅ See three category tabs (Carpet, Pool, Furniture)
- ✅ Create a new task
- ✅ Drag tasks between columns
- ✅ Edit and delete tasks

## 🎯 Your App Features

- **Kanban Board**: Drag-and-drop between To Do, In Progress, Done
- **Categories**: Filter by Carpet 🪟, Pool 🏊, Furniture 🛋️
- **Task Details**: Title, description, priority, due date
- **Mobile Responsive**: Works on phones and tablets
- **No Authentication**: Simple URL-based access

## 📂 Project Structure

```
house-tasks/
├── app/
│   ├── api/               # API routes
│   │   ├── categories/    # GET categories
│   │   └── tasks/         # CRUD operations for tasks
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main Kanban board page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── kanban-board.tsx   # Main board with drag-drop
│   ├── kanban-column.tsx  # Individual column
│   ├── task-card.tsx      # Task card component
│   ├── add-task-dialog.tsx
│   └── edit-task-dialog.tsx
├── lib/
│   └── db.ts              # Database utilities and types
├── db/
│   └── schema.sql         # Database schema + seed data
└── README.md              # Full documentation
```

## 🎨 Customization

### Add a New Category

Edit `db/schema.sql`:
```sql
INSERT INTO categories (name, icon, color, "order") VALUES 
  ('Garden', '🌿', 'green', 4);
```

Run the INSERT in your database query editor.

### Change Colors

Update `app/page.tsx` - `categoryColors` object:
```typescript
const categoryColors = {
  blue: '...',
  green: 'data-[state=active]:bg-green-500 ...',
};
```

## 📖 Full Documentation

- `README.md` - Complete documentation
- `DEPLOYMENT.md` - Detailed deployment guide
- `db/schema.sql` - Database schema with comments

## 🆘 Need Help?

**Database not connecting?**
- Check environment variables in Vercel
- Verify schema was applied correctly

**Build failing?**
- Run `npm run build` locally first
- Check Vercel deployment logs

**Drag-and-drop not working?**
- Ensure JavaScript is enabled
- Check browser console for errors

## 🎉 You're All Set!

Your house task tracker is ready to help organize your home projects. Add tasks, drag them around, and keep your renovations on track!

---

**Live Demo URL**: `https://your-project.vercel.app` (after deployment)
