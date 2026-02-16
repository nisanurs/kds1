import { Trash2, Check, X } from 'lucide-react';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
    return (
        <div
            className={`group flex items-center justify-between p-4 mb-3 rounded-xl backdrop-blur-md transition-all duration-300 ${todo.completed
                    ? 'bg-green-500/10 border border-green-500/20'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
        >
            <div className="flex items-center gap-3 flex-1 overflow-hidden" onClick={() => toggleTodo(todo.id)}>
                <button
                    className={`p-1 rounded-full border transition-colors ${todo.completed
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-500 text-transparent hover:border-gray-300'
                        }`}
                >
                    <Check size={16} strokeWidth={3} />
                </button>
                <span
                    className={`text-lg truncate transition-all duration-300 ${todo.completed ? 'text-gray-500 line-through' : 'text-gray-100'
                        }`}
                >
                    {todo.text}
                </span>
            </div>

            <button
                onClick={() => deleteTodo(todo.id)}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Delete task"
            >
                <Trash2 size={20} />
            </button>
        </div>
    );
}

export default TodoItem;
