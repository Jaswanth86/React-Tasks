import { useState } from 'react';
import { 
  CheckSquare, 
  FileText, 
  BarChart3, 
  Timer, 
  Search,
  Menu,
  X
} from 'lucide-react';
import TodoApp from './components/Todo/TodoApp';
import UserForm from './components/Forms/UserForm';
import MultiProgressBar from './components/Progress/MultiProgressBar';
import CountdownTimer from './components/Timer/CountdownTimer';
import SearchList from './components/Search/SearchList';

function App() {
  const [activeTask, setActiveTask] = useState('todo');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tasks = [
    { id: 'todo', name: 'Todo App', icon: CheckSquare, component: TodoApp },
    { id: 'form', name: 'User Form', icon: FileText, component: UserForm },
    { id: 'progress', name: 'Progress Bar', icon: BarChart3, component: MultiProgressBar },
    { id: 'timer', name: 'Timer', icon: Timer, component: CountdownTimer },
    { id: 'search', name: 'Live Search', icon: Search, component: SearchList },
  ];

  const ActiveComponent = tasks.find(task => task.id === activeTask)?.component || TodoApp;

  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                React Internship Assignment
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Vasundharaa Geo Technologies Pvt Ltd
              </p>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-2">
              {tasks.map(task => {
                const Icon = task.icon;
                return (
                  <button
                    key={task.id}
                    onClick={() => setActiveTask(task.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      activeTask === task.id
                        ? 'bg-slate-800 text-white shadow-lg scale-105'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {task.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 space-y-2">
              {tasks.map(task => {
                const Icon = task.icon;
                return (
                  <button
                    key={task.id}
                    onClick={() => {
                      setActiveTask(task.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                      activeTask === task.id
                        ? 'bg-slate-800 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {task.name}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <ActiveComponent />
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-slate-200 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-slate-600 text-sm">
            <p>© 2026 React Internship Assignment</p>
            <p className="mt-1">Built with React, Vite, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;