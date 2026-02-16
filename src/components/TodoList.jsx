import TodoItem from './TodoItem';

function TodoList({ todos, toggleTodo, deleteTodo }) {
    if (todos.length === 0) {
        return (
            <div className="text-center text-gray-500 mt-10 p-8 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm">
                <p>No tasks yet. Add one to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                />
            ))}
        </div>
    );
}

export default TodoList;
