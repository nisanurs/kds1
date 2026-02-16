import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        return JSON.parse(savedTodos);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 p-6 md:p-8">
        <header className="mb-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="text-yellow-300" />
            <h1 className="text-3xl font-bold text-white tracking-tight">Focus</h1>
          </div>
          <p className="text-blue-200 text-sm">Clear your mind, organize your day.</p>
        </header>

        <TodoForm addTodo={addTodo} />

        <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          <TodoList
            todos={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex justify-between text-xs text-gray-400">
          <span>{todos.filter(t => !t.completed).length} items left</span>
          <span>{todos.length} total</span>
        </div>
      </div>
    </div>
  );
}

export default App;
