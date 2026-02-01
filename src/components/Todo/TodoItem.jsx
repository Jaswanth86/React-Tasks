import { Trash2, Check } from 'lucide-react';

const TodoItem = ({ task, onToggle, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-rose-500 bg-rose-50';
      case 'medium':
        return 'border-l-amber-500 bg-amber-50';
      case 'low':
        return 'border-l-emerald-500 bg-emerald-50';
      default:
        return 'border-l-slate-400 bg-white';
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-rose-100 text-rose-700 border-rose-300',
      medium: 'bg-amber-100 text-amber-700 border-amber-300',
      low: 'bg-emerald-100 text-emerald-700 border-emerald-300'
    };
    return colors[priority] || 'bg-slate-100 text-slate-700 border-slate-300';
  };

  return (
    <div className={`task-animation border-l-4 ${getPriorityColor(task.priority)} rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 mb-3`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={() => onToggle(task.id)}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              task.completed
                ? 'bg-emerald-500 border-emerald-500'
                : 'border-slate-300 hover:border-emerald-400'
            }`}
          >
            {task.completed && <Check className="w-4 h-4 text-white" />}
          </button>
          <div className="flex-1">
            <p className={`text-slate-800 ${task.completed ? 'line-through opacity-60' : ''}`}>
              {task.text}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityBadge(task.priority)} font-medium uppercase tracking-wide`}>
            {task.priority}
          </span>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-rose-500 hover:bg-rose-100 rounded-lg transition-colors"
            aria-label="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;