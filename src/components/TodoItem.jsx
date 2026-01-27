// src/components/TodoItem.jsx
import { FaTrash } from 'react-icons/fa'

const priorityStyles = {
  low: 'bg-green-50 text-green-700 border-green-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  high: 'bg-red-50 text-red-700 border-red-200',
}

const priorityLabel = {
  low: 'Niski',
  medium: 'Średni',
  high: 'Wysoki',
}

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="flex items-center gap-3 p-3 bg-white border rounded-lg shadow-sm hover:shadow-md transition-all">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        aria-label={`Oznacz zadanie jako ${todo.completed ? 'nieukończone' : 'ukończone'}`}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${priorityStyles[todo.priority]}`}
          >
            {priorityLabel[todo.priority]}
          </span>
          <span
            className={`text-sm break-words ${
              todo.completed ? 'line-through text-gray-400' : 'text-gray-900'
            }`}
          >
            {todo.text}
          </span>
        </div>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        aria-label={`Usuń zadanie ${todo.text}`}
        className="p-2 text-red-500 hover:text-red-700 transition-colors"
      >
        <FaTrash />
      </button>
    </li>
  )
}

export default TodoItem
