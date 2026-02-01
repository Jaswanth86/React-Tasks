import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import TodoItem from './TodoItem';
import FilterControls from './FilterControls';

const TodoApp = () => {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');

  const addTask = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      const newTask = {
        id: Date.now(),
        text: taskText.trim(),
        completed: false,
        priority: priority
      };
      setTasks([...tasks, newTask]);
      setTaskText('');
      setPriority('medium');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();
  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-200">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">Task Manager</h2>
        <p className="text-slate-600 mb-6">Organize your day with priorities</p>

        <form onSubmit={addTask} className="mb-6">
          <div className="flex gap-3 mb-3">
            <input
              type="text"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 bg-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button
              type="submit"
              className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center gap-2 font-medium"
            >
              <Plus className="w-5 h-5" />
              Add
            </button>
          </div>
        </form>

        <div className="flex items-center justify-between mb-6">
          <FilterControls currentFilter={filter} onFilterChange={setFilter} />
          <div className="flex gap-4 text-sm">
            <span className="text-slate-600">Total: <strong>{stats.total}</strong></span>
            <span className="text-amber-600">Active: <strong>{stats.active}</strong></span>
            <span className="text-emerald-600">Done: <strong>{stats.completed}</strong></span>
          </div>
        </div>

        <div className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <p className="text-lg">
                {filter === 'all' ? 'No tasks yet. Add one to get started!' :
                 filter === 'active' ? 'No active tasks. Great job!' :
                 'No completed tasks yet. Keep going!'}
              </p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TodoItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;