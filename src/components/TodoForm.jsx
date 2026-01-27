import { useState } from 'react'
import DatePicker from 'react-datepicker'

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim(), priority, dueDate)
    setText('')
    setPriority('medium')
    setDueDate(null)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 bg-white rounded-xl shadow-md p-4"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Co dziś zrobisz?"
        className="w-full p-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Priorytet */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="text-gray-500">Priorytet:</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPriority('low')}
            className={`px-2 py-1 rounded-full border ${
              priority === 'low'
                ? 'bg-green-500 text-white border-green-500'
                : 'bg-green-50 text-green-700 border-green-300'
            }`}
          >
            Niski
          </button>
          <button
            type="button"
            onClick={() => setPriority('medium')}
            className={`px-2 py-1 rounded-full border ${
              priority === 'medium'
                ? 'bg-yellow-500 text-white border-yellow-500'
                : 'bg-yellow-50 text-yellow-700 border-yellow-300'
            }`}
          >
            Średni
          </button>
          <button
            type="button"
            onClick={() => setPriority('high')}
            className={`px-2 py-1 rounded-full border ${
              priority === 'high'
                ? 'bg-red-500 text-white border-red-500'
                : 'bg-red-50 text-red-700 border-red-300'
            }`}
          >
            Wysoki
          </button>
        </div>
      </div>

      {/* Kalendarz */}
      <div className="flex flex-col gap-1 text-xs">
        <span className="text-gray-500">Termin (opcjonalnie):</span>
        <DatePicker
          selected={dueDate}
          onChange={(date) => setDueDate(date)}
          placeholderText="Wybierz datę"
          dateFormat="yyyy-MM-dd"
          minDate={new Date()}
          className="w-full p-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          calendarClassName="!bg-white !border !border-gray-200 !shadow-lg"
        />
      </div>

      <button
        type="submit"
        className="mt-1 w-full px-4 py-2.5 bg-gray-500 text-white text-sm font-semibold
           rounded-lg hover:bg-gray-700 transition-colors"
      >
        Dodaj zadanie
      </button>
    </form>
  )
}

export default TodoForm
