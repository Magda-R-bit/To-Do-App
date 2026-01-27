import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) setTodos(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text, priority, dueDate) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      priority,
      dueDate: dueDate ? dueDate.toISOString() : null, // zapisujemy ISO
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  const visibleTodos = todos
    .filter((todo) => {
      if (filter === 'active') return !todo.completed
      if (filter === 'completed') return todo.completed
      return true
    })
    .filter((todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase().trim())
    )

  const filters = [
    { id: 'all', label: 'Wszystkie' },
    { id: 'active', label: 'Aktywne' },
    { id: 'completed', label: 'Ukończone' },
  ]

  return (
    <div className="min-h-screen bg-[url('/background/todoBackground.jpg')] bg-cover bg-center bg-fixed py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 bg-gradient-to-r from-slate-500 via-slate-600 to-slate-800 text-white">
          <h1 className="text-3xl font-bold text-center mb-2">Moja Lista Todo</h1>
          <p className="text-blue-100 text-center opacity-90">
            {todos.length} zadań, {todos.filter((t) => !t.completed).length} do zrobienia
          </p>
        </div>

        <div className="p-6 pb-0">
          <TodoForm onAdd={addTodo} />
        </div>

        <div className="px-6 pt-4 space-y-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Szukaj zadań..."
            className="w-full p-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <div className="flex gap-2 justify-center">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  filter === f.id
                    ? 'bg-purple-400 text-white border-purple-400'
                    : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-3">
          <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />

          <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
            <span>{visibleTodos.length} widocznych zadań</span>
            <button
              onClick={clearCompleted}
              className="text-red-500 hover:text-red-600 font-medium"
            >
              Usuń ukończone
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
