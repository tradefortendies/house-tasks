'use client';

import { Task } from '@/lib/db';
import { TaskCard } from './task-card';
import { AddTaskDialog } from './add-task-dialog';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

interface KanbanColumnProps {
  status: Task['status'];
  title: string;
  tasks: Task[];
  categoryId: string | null;
  onAddTask: (task: Omit<Task, 'id' | 'created_at' | 'completed_at'>) => Promise<void>;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const statusColors = {
  todo: 'bg-gray-100 border-gray-300',
  inprogress: 'bg-blue-50 border-blue-300',
  done: 'bg-green-50 border-green-300',
};

export function KanbanColumn({
  status,
  title,
  tasks,
  categoryId,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div className="flex-1 min-w-[300px] flex flex-col">
      <div className={`rounded-t-lg border-2 border-b-0 p-3 ${statusColors[status]}`}>
        <h2 className="font-bold text-sm uppercase tracking-wide">
          {title}
          <span className="ml-2 text-xs font-normal">({tasks.length})</span>
        </h2>
      </div>
      
      <div
        ref={setNodeRef}
        className={`flex-1 border-2 rounded-b-lg p-4 min-h-[500px] transition-colors ${
          isOver ? 'bg-blue-50 border-blue-400' : 'bg-white border-gray-200'
        }`}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        </SortableContext>

        <div className="mt-4">
          <AddTaskDialog categoryId={categoryId} status={status} onAdd={onAddTask} />
        </div>
      </div>
    </div>
  );
}
