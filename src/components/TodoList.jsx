// src/components/TodoList.jsx
import TodoItem from './TodoItem'

const TodoList = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <p className="text-sm text-gray-400 text-center py-6">
        Brak zadań do wyświetlenia. Dodaj coś powyżej ✨
      </p>
    )
  }

  return (
    <ul className="space-y-2 max-h-80 overflow-y-auto pr-1">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
