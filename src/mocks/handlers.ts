import { http, HttpResponse } from 'msw';
import type { Task } from '../features/tasks/tasksSlice';

const TASKS_KEY = 'tasks';
const AUTH_KEY = 'auth_token';

function getTasks(): Task[] {
  const data = localStorage.getItem(TASKS_KEY);
  return data ? JSON.parse(data) : [];
}
function setTasks(tasks: Task[]) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export const handlers = [
  http.post('/login', async ({ request }) => {
    const body = await request.json();
    if ((body as { username: string; password: string }).username === 'user' && (body as { username: string; password: string }).password === 'password') {
      const token = 'fake-jwt-token';
      localStorage.setItem(AUTH_KEY, token);
      return HttpResponse.json({ token }, { status: 200 });
    }
    return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }),
  http.get('/tasks', () => {
    const token = localStorage.getItem(AUTH_KEY);
    if (!token) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    return HttpResponse.json(getTasks(), { status: 200 });
  }),
  http.post('/tasks', async ({ request }) => {
    const token = localStorage.getItem(AUTH_KEY);
    if (!token) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    const task = await request.json() as Task;
    const tasks = getTasks();
    tasks.push(task);
    setTasks(tasks);
    return HttpResponse.json(task, { status: 201 });
  }),
  http.put('/tasks/:id', async ({ request, params }) => {
    const token = localStorage.getItem(AUTH_KEY);
    if (!token) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    const updatedTask = await request.json() as Task;
    let tasks = getTasks();
    tasks = tasks.map((t) => t.id === params.id ? updatedTask : t);
    setTasks(tasks);
    return HttpResponse.json(updatedTask, { status: 200 });
  }),
  http.delete('/tasks/:id', ({ params }) => {
    const token = localStorage.getItem(AUTH_KEY);
    if (!token) return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    let tasks = getTasks();
    tasks = tasks.filter((t) => t.id !== params.id);
    setTasks(tasks);
    return HttpResponse.json({ id: params.id }, { status: 200 });
  }),
];
