# 🏠 House Task Tracker

A beautiful, intuitive Kanban board application for managing home improvement projects. Built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

- **Kanban Board**: Drag-and-drop tasks between To Do, In Progress, and Done columns
- **Category Tabs**: Organize tasks by Carpet 🪟, Pool 🏊, and Furniture 🛋️
- **Task Management**: Create, edit, and delete tasks with ease
- **Priority Levels**: Mark tasks as low, medium, or high priority
- **Due Dates**: Set and track task deadlines
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **No Authentication**: Simple access via obscure URL

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Database**: Vercel Postgres (or Neon)
- **Drag & Drop**: @dnd-kit
- **Deployment**: Vercel

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- A Vercel account (for database and deployment)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/tradefortendies/house-tasks.git
   cd house-tasks
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   
   Create a Postgres database on Vercel or Neon:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard) → Storage → Create Database
   - Choose Postgres and create your database
   - Copy the environment variables

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your database connection strings from Vercel/Neon.

5. **Initialize the database**
   
   Run the schema migration:
   ```bash
   # Connect to your database and run:
   psql $POSTGRES_URL -f db/schema.sql
   ```
   
   Or use Vercel's SQL editor to paste and run the contents of `db/schema.sql`.

6. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deployment

### Deploy to Vercel

1. **Push to GitHub** (if not already done)
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Connect your database**
   - In Project Settings → Storage
   - Connect your existing Postgres database
   - Environment variables will be automatically added

4. **Deploy**
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

### Database Migration

The database schema is in `db/schema.sql`. To apply it:

**Option 1: Vercel Dashboard**
- Go to Storage → Your Database → Query
- Paste the contents of `db/schema.sql` and execute

**Option 2: Command Line**
```bash
psql $POSTGRES_URL -f db/schema.sql
```

## 🎨 Color Scheme

- **Carpet** (Blue): `#3b82f6`
- **Pool** (Cyan): `#06b6d4`
- **Furniture** (Purple): `#a855f7`

## 📱 Usage

1. **Select a Category**: Choose between All Tasks, Carpet, Pool, or Furniture tabs
2. **Add Tasks**: Click "Add Task" in any column to create a new task
3. **Drag & Drop**: Drag tasks between columns to update their status
4. **Edit Tasks**: Click the edit icon on any task card to modify details
5. **Delete Tasks**: Click the trash icon to remove a task

## 🔧 Configuration

### Adding New Categories

Edit the seed data in `db/schema.sql`:

```sql
INSERT INTO categories (name, icon, color, "order") VALUES 
  ('New Category', '🎨', 'color', 4);
```

### Customizing Colors

Update the `categoryColors` object in `app/page.tsx` and add corresponding Tailwind classes.

## 📝 API Routes

- `GET /api/categories` - Fetch all categories
- `GET /api/tasks` - Fetch all tasks (or filter by `?category_id=...`)
- `POST /api/tasks` - Create a new task
- `PATCH /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📄 License

MIT

## 🐛 Troubleshooting

### Database Connection Issues
- Verify your `.env.local` contains correct database credentials
- Check that your database is accessible from your local environment
- Ensure the schema has been properly migrated

### Build Errors
- Clear the `.next` cache: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Drag & Drop Not Working
- Ensure JavaScript is enabled in your browser
- Check the browser console for any errors

## 📞 Support

For issues or questions, open an issue on GitHub.

---

Built with ❤️ for better home organization
