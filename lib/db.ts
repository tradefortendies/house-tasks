import { sql } from '@vercel/postgres';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  order: number;
}

export interface Task {
  id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  status: 'todo' | 'inprogress' | 'done';
  priority: 'low' | 'medium' | 'high';
  due_date: string | null;
  created_at: string;
  completed_at: string | null;
  order: number;
}

export async function getCategories(): Promise<Category[]> {
  try {
    const { rows } = await sql<Category>`
      SELECT * FROM categories ORDER BY "order" ASC
    `;
    return rows;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
}

export async function getTasks(categoryId?: string): Promise<Task[]> {
  try {
    if (categoryId) {
      const { rows } = await sql<Task>`
        SELECT * FROM tasks 
        WHERE category_id = ${categoryId}
        ORDER BY "order" ASC, created_at DESC
      `;
      return rows;
    } else {
      const { rows } = await sql<Task>`
        SELECT * FROM tasks 
        ORDER BY "order" ASC, created_at DESC
      `;
      return rows;
    }
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
}

export async function createTask(task: Omit<Task, 'id' | 'created_at' | 'completed_at'>): Promise<Task> {
  try {
    const { rows } = await sql<Task>`
      INSERT INTO tasks (category_id, title, description, status, priority, due_date, "order")
      VALUES (${task.category_id}, ${task.title}, ${task.description}, ${task.status}, ${task.priority}, ${task.due_date}, ${task.order})
      RETURNING *
    `;
    return rows[0];
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  try {
    // Build dynamic update query
    const setClauses: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (updates.title !== undefined) {
      setClauses.push(`title = $${paramIndex++}`);
      values.push(updates.title);
    }
    if (updates.description !== undefined) {
      setClauses.push(`description = $${paramIndex++}`);
      values.push(updates.description);
    }
    if (updates.status !== undefined) {
      setClauses.push(`status = $${paramIndex++}`);
      values.push(updates.status);
      if (updates.status === 'done') {
        setClauses.push(`completed_at = NOW()`);
      } else if (updates.completed_at === null) {
        setClauses.push(`completed_at = NULL`);
      }
    }
    if (updates.priority !== undefined) {
      setClauses.push(`priority = $${paramIndex++}`);
      values.push(updates.priority);
    }
    if (updates.due_date !== undefined) {
      setClauses.push(`due_date = $${paramIndex++}`);
      values.push(updates.due_date);
    }
    if (updates.category_id !== undefined) {
      setClauses.push(`category_id = $${paramIndex++}`);
      values.push(updates.category_id);
    }
    if (updates.order !== undefined) {
      setClauses.push(`"order" = $${paramIndex++}`);
      values.push(updates.order);
    }

    values.push(id);

    const { rows } = await sql.query<Task>(
      `UPDATE tasks SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );

    return rows[0];
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
}

export async function deleteTask(id: string): Promise<void> {
  try {
    await sql`DELETE FROM tasks WHERE id = ${id}`;
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
}
