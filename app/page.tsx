import { getCategories, getTasks } from '@/lib/db';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { KanbanBoard } from '@/components/kanban-board';

const categoryColors = {
  blue: 'data-[state=active]:bg-blue-500 data-[state=active]:text-white hover:bg-blue-100',
  cyan: 'data-[state=active]:bg-cyan-500 data-[state=active]:text-white hover:bg-cyan-100',
  purple: 'data-[state=active]:bg-purple-500 data-[state=active]:text-white hover:bg-purple-100',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const [categories, allTasks] = await Promise.all([
    getCategories(),
    getTasks(),
  ]);

  const defaultCategory = categories[0]?.id || null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🏠 House Task Tracker
          </h1>
          <p className="text-gray-600">
            Manage your home improvement projects with ease
          </p>
        </div>

        <Tabs defaultValue={defaultCategory || 'all'} className="w-full">
          <TabsList className="mb-6 bg-white border shadow-sm p-1">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-gray-800 data-[state=active]:text-white"
            >
              All Tasks
            </TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className={categoryColors[category.color as keyof typeof categoryColors] || ''}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <KanbanBoard initialTasks={allTasks} categoryId={null} />
          </TabsContent>

          {categories.map((category) => {
            const categoryTasks = allTasks.filter(
              (task) => task.category_id === category.id
            );
            return (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <KanbanBoard initialTasks={categoryTasks} categoryId={category.id} />
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </main>
  );
}
