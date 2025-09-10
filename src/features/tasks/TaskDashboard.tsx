import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../../store';
import { setTasks, addTask, updateTask, deleteTask, setError } from './tasksSlice';
import type { Task } from './tasksSlice';
import type { RootState } from '../../store';
import { logout } from '../auth/authSlice';
import { toggleTheme } from '../theme/themeSlice';
import { v4 as uuidv4 } from 'uuid';
import { 
  ClipboardList, 
  LogOut, 
  Sun, 
  Moon, 
  PlusCircle,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  ListTodo,
  X
} from 'lucide-react';

const TaskDashboard: React.FC = () => {
  const dispatch = useDispatch();
  const { tasks, error } = useAppSelector((state: RootState) => (state as RootState).tasks);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<{ id?: string; title: string; description: string; status: 'todo' | 'in-progress' | 'done' }>({ title: '', description: '', status: 'todo' });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetch('/tasks', { headers: { Authorization: 'Bearer fake-jwt-token' } })
      .then(res => res.json())
      .then(data => {
        dispatch(setTasks(data));
        setLoading(false);
      })
      .catch(() => {
        dispatch(setError('Failed to load tasks'));
        setLoading(false);
      });
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editing && form.id) {
      const updated = { ...form } as Task;
      await fetch(`/tasks/${form.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer fake-jwt-token' },
        body: JSON.stringify(updated),
      });
      dispatch(updateTask(updated));
    } else {
      const newTask = { ...form, id: uuidv4() } as Task;
      await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer fake-jwt-token' },
        body: JSON.stringify(newTask),
      });
      dispatch(addTask(newTask));
    }
    setForm({ title: '', description: '', status: 'todo' });
    setEditing(false);
  };

  const handleEdit = (task: Task) => {
    setForm(task);
    setEditing(true);
  };

  const handleDelete = async (id: string) => {
    await fetch(`/tasks/${id}`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer fake-jwt-token' },
    });
    dispatch(deleteTask(id));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const isDarkMode = useAppSelector((state: RootState) => state.theme.isDarkMode);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      <nav className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} shadow-sm transition-colors duration-200`}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ClipboardList className={`h-8 w-8 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'} transition-colors duration-200`}>
              TaskMaster Pro
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleThemeToggle}
              className={`p-2 rounded-lg ${
                isDarkMode 
                  ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              } transition-colors duration-200`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button 
              onClick={handleLogout} 
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200 flex items-center gap-2"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto py-8 px-4">
        <form onSubmit={handleSubmit} className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} p-6 rounded-lg shadow-md mb-8 transition-colors duration-200`}>
          <div className="flex items-center gap-2 mb-6">
            <PlusCircle className={`h-6 w-6 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {editing ? 'Edit Task' : 'Add New Task'}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Title</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <ListTodo className={`h-5 w-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                </div>
                <input
                  className={`w-full pl-10 pr-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 border transition-all ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                  name="title"
                  placeholder="Enter task title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Status</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock className={`h-5 w-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                </div>
                <select
                  className={`w-full pl-10 pr-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 border transition-all appearance-none ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Description</label>
              <textarea
                className={`w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 border transition-all ${
                  isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
                name="description"
                placeholder="Enter task description"
                value={form.description}
                onChange={handleChange}
                rows={3}
              />
            </div>
          </div>
          <div className="mt-6 flex gap-2">
            <button 
              className={`flex-1 md:flex-none text-white px-6 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 ${
                isDarkMode 
                  ? 'bg-indigo-600 hover:bg-indigo-700' 
                  : 'bg-indigo-500 hover:bg-indigo-600'
              }`}
              type="submit"
            >
              {editing ? (
                <>
                  <Edit2 className="h-5 w-5" />
                  Update Task
                </>
              ) : (
                <>
                  <PlusCircle className="h-5 w-5" />
                  Add Task
                </>
              )}
            </button>
            {editing && (
              <button 
                type="button" 
                className={`flex-1 md:flex-none px-6 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 ${
                  isDarkMode
                    ? 'border border-gray-600 text-gray-300 hover:bg-gray-700'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
                onClick={() => { setEditing(false); setForm({ title: '', description: '', status: 'todo' }); }}
              >
                <X className="h-5 w-5" />
                Cancel
              </button>
            )}
          </div>
        </form>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className={`animate-spin rounded-full h-12 w-12 border-t-2 border-r-2 border-b-2 ${
              isDarkMode ? 'border-indigo-400' : 'border-indigo-600'
            }`}></div>
          </div>
        ) : error ? (
          <div className={`px-4 py-3 rounded-lg ${
            isDarkMode 
              ? 'bg-red-900/50 border border-red-700 text-red-200' 
              : 'bg-red-100 border border-red-400 text-red-700'
          }`}>
            {error}
          </div>
        ) : tasks.length === 0 ? (
          <div className={`text-center py-12 px-4 rounded-lg ${
            isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
          }`}>
            <ClipboardList className={`mx-auto h-12 w-12 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            <h3 className={`mt-4 text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              No tasks yet
            </h3>
            <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Start organizing your work by creating your first task
            </p>
            <button 
              onClick={() => (document.querySelector('input[name="title"]') as HTMLInputElement)?.focus()}
              className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                isDarkMode 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                  : 'bg-indigo-500 hover:bg-indigo-600 text-white'
              }`}
            >
              <PlusCircle className="h-5 w-5" />
              Create a task
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task: Task) => (
              <div 
                key={task.id} 
                className={`p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 ${
                  isDarkMode 
                    ? 'bg-gray-800 hover:bg-gray-750 border border-gray-700' 
                    : 'bg-white hover:bg-gray-50 border border-gray-100'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    {task.status === 'done' ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                    ) : task.status === 'in-progress' ? (
                      <Clock className="h-6 w-6 text-yellow-500 flex-shrink-0" />
                    ) : (
                      <ListTodo className="h-6 w-6 text-blue-500 flex-shrink-0" />
                    )}
                    <h3 className={`font-bold text-lg truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>
                  </div>
                  <span className={`px-3 py-1 text-xs rounded-full flex items-center gap-1 ${
                    isDarkMode ? (
                      task.status === 'done' ? 'bg-green-900/50 text-green-100 border border-green-800' :
                      task.status === 'in-progress' ? 'bg-yellow-900/50 text-yellow-100 border border-yellow-800' :
                      'bg-blue-900/50 text-blue-100 border border-blue-800'
                    ) : (
                      task.status === 'done' ? 'bg-green-50 text-green-700 border border-green-200' :
                      task.status === 'in-progress' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                      'bg-blue-50 text-blue-700 border border-blue-200'
                    )
                  }`}>
                    {task.status}
                  </span>
                </div>
                <p className={`mb-6 line-clamp-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {task.description}
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEdit(task)}
                    className={`flex-1 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 ${
                      isDarkMode 
                        ? 'bg-indigo-600 hover:bg-indigo-700' 
                        : 'bg-indigo-500 hover:bg-indigo-600'
                    }`}
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(task.id)}
                    className={`flex-1 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 ${
                      isDarkMode 
                        ? 'bg-red-600 hover:bg-red-700' 
                        : 'bg-red-500 hover:bg-red-600'
                    }`}
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDashboard;
